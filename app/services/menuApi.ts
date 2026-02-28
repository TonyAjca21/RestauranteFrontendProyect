
const apiBase = process.env.NEXT_PUBLIC_API_BASE;

export async function getCategoriaMenus(){
     const res = await fetch(`${apiBase}/menu/public`)
    
     if(!res.ok) throw new Error("error obetener menu catgeoria")
        return res
}