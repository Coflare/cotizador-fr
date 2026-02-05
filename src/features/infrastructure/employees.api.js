export const fetchEmployees = async () => {
    const res = await fetch('/api/employees')
    return res.json()
}