
export default async function ProfileId({params}:any){
const {id}=await params;
    return (
        <div className="flex flex-col justify-center items-center min-h-screen py-2">
             <h1>Profile</h1>
             <hr />
             <p className="text-2xl">Profile Id: <span className="p-2 bg-orange-500 text-black rounded">{id}</span></p>
             </div>
    )
}