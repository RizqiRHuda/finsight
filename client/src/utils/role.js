export const getBasePath = () => {
    const role = localStorage.getItem('role')
    // console.log(role)
    return role === 'admin' ? '/admin' : '/user'
}
