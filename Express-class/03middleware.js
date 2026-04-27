


function block_1_httpMethods() {
    return new Promise((resolve) => {
  const app=express()
        const logs = []
        app.use(express.json({limit:'50 kb'})) // built in middleware 

        // 🔹 Logger Middleware
        app.use((req, res, next) => {
            const logEntry = `${req.method} ${req.url}`
            logs.push(logEntry)
            console.log(`[LOG] - ${logEntry}`)
            next()
        })

        // 🔹 Timer Middleware
        app.use((req, res, next) => {
            req.startTime = Date.now()

            res.on('finish', () => {
                const duration = Date.now() - req.startTime
                console.log(`[TIMER] ${req.method} ${req.url} - ${duration}ms`)
            })

            next()
        })

        // 🔹 Auth Middleware
        function authMe(req, res, next) {
            const token = req.headers['x-auth-token']

            if (!token) {
                return res.status(401).json({ error: "No token, please login" })
            }

            if (token !== "secret-chaicode") {
                return res.status(403).json({ error: "Invalid token" })
            }

            req.user = { id: 1, name: "Hitesh", role: "admin" }
            next()
        }

        // 🔹 Role Middleware
        function getRole(role) {
            return (req, res, next) => {
                if (!req.user || req.user.role !== role) {
                    return res.status(403).json({ error: `Role ${role} required` })
                }
                next() 
            }
        }

        function rateLimit(maxRequest){
            let count=0;
            return(req,res,next)=>{
                count++;
                if(count>maxRequest){
                    return res.status(429).json({error:"Too many reqquest please  try after sometime"})
                }

                next()
            }
        }


        const limitedEndPoint=rateLimit(3)
        app.get('/limited',limitedEndPoint,(req,res)=>{})

        // 🔹 Route
        app.get('/profile', authMe, getRole('admin'), (req, res) => {
            res.json({
                message: "Welcome Admin",
                user: req.user
            })
        })



        resolve()
    })
}
    