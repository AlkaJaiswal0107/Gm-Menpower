import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminOrgChart');

export const getAdminOrgChart = async (params = {}) => {
  const [usersRes, deptsRes] = await Promise.all([
    api.get('/admin/users'),
    api.get('/admin/departments'),
  ]);
  const users = usersRes.data?.data || [];
  const departments = deptsRes.data?.data || [];
  const mapEmp = (u, deptName) => ({
    id: u.id,
    type: 'employee',
    name: u.employeeProfile?.fullName || u.name || u.email,
    email: u.email,
    phone: u.employeeProfile?.phone || '',
    role: u.role,
    designation: u.employeeProfile?.designation || u.role,
    department: deptName || u.employeeProfile?.department?.name || 'Unassigned',
    departmentId: u.employeeProfile?.departmentId || u.employeeProfile?.department?.id || null,
    location: u.location || u.employeeProfile?.location?.name || '',
    empId: u.employeeProfile?.employeeId || '',
    status: u.status || (u.isActive ? 'Active' : 'Inactive'),
    img: u.avatar || u.employeeProfile?.avatarUrl || '',
    joinDate: u.employeeProfile?.joiningDate || u.createdAt,
    children: [],
  });

  const deptNodes = departments.map((dept) => {
    const deptEmps = users
      .filter((u) => {
        const empDeptId = u.employeeProfile?.departmentId || u.employeeProfile?.department?.id;
        const empDeptName = u.employeeProfile?.department?.name;
        return empDeptId === dept.id || (empDeptName && empDeptName === dept.name);
      })
      .map((u) => mapEmp(u, dept.name));

    return {
      id: dept.id,
      type: 'department',
      name: dept.name,
      code: dept.code || '',
      color: dept.color || '#4f46e5',
      head: dept.head || '',
      description: dept.description || '',
      children: [],
      employees: deptEmps,
    };
  });

  const unassignedEmps = users
    .filter((u) => {
      const empDeptId = u.employeeProfile?.departmentId || u.employeeProfile?.department?.id;
      return !empDeptId || !departments.some((d) => d.id === empDeptId);
    })
    .map((u) => mapEmp(u, 'Unassigned'));

  const fullTree = unassignedEmps.length > 0
    ? [
        ...deptNodes,
        {
          id: 'unassigned',
          type: 'department',
          name: 'Unassigned',
          code: 'GEN',
          color: '#64708a',
          head: '',
          description: 'Employees without a department',
          children: [],
          employees: unassignedEmps,
        },
      ]
    : deptNodes;

  const tree = params?.departmentId ? fullTree.filter((d) => d.id === params.departmentId) : fullTree;

  return {
    data: {
      success: true,
      data: {
        tree,
        stats: { totalDepartments: departments.length, totalEmployees: users.length },
      },
    },
  };
};
