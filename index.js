const jsonServer=require('json-server')

const empServer=jsonServer.create()

const router=jsonServer.router('db.json')

const middleware=jsonServer.defaults()

const PORT=4000

empServer.use(middleware)

empServer.use(router)

empServer.listen(PORT,()=>{
    console.log(`Db connected successfully and running in PORT${PORT}..... and waiting for client request..`);
    
})

