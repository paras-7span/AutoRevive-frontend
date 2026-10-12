export const loginUser = async (userData) => {
    const config = useRuntimeConfig()
    const apiurl = config?.public?.authApiUrl

    try {
        const response = await fetch(apiurl)
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`)
        }

        const users = await response.json()
        const email = userData?.email?.trim().toLowerCase()
        const password = userData?.password

        const matchedUser = users?.find(
            (u) => u.email?.toLowerCase() === email && u.password === password
        )

        if (!matchedUser) {
            throw new Error('Invalid email or password')
        }

        console.log('User authenticated:', matchedUser)
        return matchedUser
    } catch (error) {
        console.error('Error during authentication:', error)
        throw error
    }
}

