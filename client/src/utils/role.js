export const getBasePath = () => {
    const role = localStorage.getItem('role')
    if (!role) throw new Error('Role not found')
    console.log(role)
    return role === 'admin' ? '/admin' : '/user'
}
