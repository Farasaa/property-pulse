'use server'
 
import connectDB from "~/config/database"
import Message from "~/models/Message"
 
import { getSessionUser } from "~/utils/getSessionUser"
import { revalidatePath } from "next/cache"


export default async function deleteMessage(messageId:string){
  await connectDB()

  const sessionUser = await getSessionUser()
     if(!sessionUser || !sessionUser.userId){
        throw new Error('User ID is required')
    }
  const {userId} = sessionUser

  const messageToDelete = await Message.findById(messageId)
  if(!messageToDelete) throw new Error('message not found')
  if(messageToDelete.recipient.toString() !== userId) throw new Error('You are not authorized to delete this message')
 
 

 
 
 
    await messageToDelete.deleteOne()   

    revalidatePath('/messages', 'page')


}