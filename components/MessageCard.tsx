'use client'

import { Message } from "@/types/message"
import markMessageAsRead from "@/app/actions/markMessageAsRead"
import deleteMessage from "@/app/actions/deleteMessage"
import { useState, useTransition } from "react"
import { toast } from 'react-toastify';

interface MessageCardProps {
    message: Message
}



export default function MessageCard({ message }: MessageCardProps) {

  const [isRead, setIsRead] = useState(message.read)
  const [isPending, startTransition] = useTransition();

const handleMarkMessageAsRead = () => {
  startTransition(async() => {
    try {
      const read = await markMessageAsRead(message._id)
      setIsRead(read)
   } catch (error: unknown) {
    toast.error(
      error instanceof Error ? error.message : "Failed to update message status"
    )
  }

  })
}

const handleDeleteMessage = () => {
  startTransition(async() => {
    try {
      const read = await deleteMessage(message._id)
   } catch (error: unknown) {
    toast.error(
      error instanceof Error ? error.message : "Failed to update message status"
    )
  }

  })
}



    return <div className="relative bg-white p-4 rounded-md shadow-md border border-gray-200">
          {!isRead && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-md">New</div>
          )}
          <h2 className="text-xl mb-4">
            <span className="font-bold">Property Inquiry</span>{' '}
            {message.property.name}
          </h2>
          <p className="text-gray-700">{message.body}</p>
          <ul>
            <li>
                <strong>Reply Email:</strong>{' '}
                <a href={`mailto:${message.email}`} className="text-blue-500">
                    {message.email}
                </a>
            </li>
                 <li>
                <strong>Reply Phone:</strong>{' '}
                <a href={`tel:${message.phone}`} className="text-blue-500">
                    {message.phone}
                </a>
            </li>
                 <li>
                <strong>Received</strong>{' '}
                 {new Date(message.createdAt).toLocaleString()}
            </li>
          </ul>
          <button
          disabled = {isPending}
          onClick={handleMarkMessageAsRead} 
          className={`mt-4 mr-3  text-white py-1 px-3 rounded-md cursor-pointer hover:text-white/50 ${isRead ? 'bg-green-500' : 'bg-blue-500'}`}>
            {isRead ? 'Unread' : 'Mark As Read'}
          </button>
           <button
           disabled = {isPending}
           onClick={handleDeleteMessage}
           className="mt-4  bg-red-500 text-white py-1 px-3 rounded-md cursor-pointer hover:text-white/50">
            Delete
          </button>

        </div>
}