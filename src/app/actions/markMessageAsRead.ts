'use server'
import { getSessionUser } from "~/utils/getSessionUser";
import connectDB from "~/config/database";
import Message from "~/models/Message";
import { revalidatePath } from "next/cache";

 
 
 async function markMessageAsRead(messageId:string) {

     await connectDB()
           const sessionUser = await getSessionUser() 
        if(!sessionUser || !sessionUser.userId){
            throw new Error('User ID is required')
        }
        
        const { userId } = sessionUser
    
        const message = await Message.findById(messageId)
    
         if(!message) throw new Error('Message not found')
         
        if(message.recipient.toString() !== userId){
            throw new Error('Unauthorized')
        }

         message.read = !message.read
         await message.save()
         
          revalidatePath('/messages', 'page')

         return message.read
        
}


export default markMessageAsRead