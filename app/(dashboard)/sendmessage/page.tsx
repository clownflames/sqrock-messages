'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Send, MessageCircle } from 'lucide-react'
import { sendMessage } from './actions'

type MessageType = {
    id?: string
    text?: string
}

export default function Page() {
    const [phoneNumber, setPhoneNumber] = useState('')
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [sending, setSending] = useState(false)

    async function fetchMessages() {
        try {
            setLoading(true)

            const res = await fetch('/api/messages')
            const data = await res.json()

            setMessages(data?.data || [])
        } catch (error) {
            console.log(error)
            alert('Failed to fetch messages')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMessages()
    }, [])

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!phoneNumber || !message) {
            return alert('Please fill all fields')
        }

        try {
            setSending(true)

            const res = await sendMessage(phoneNumber, message)

            if (res.messages) {
                alert('Message sent successfully!')

                setMessage('')
                fetchMessages()
            }
        } catch (error) {
            console.log(error)
            alert('Failed to send message')
        } finally {
            setSending(false)
        }
    }

    return (
        <div className="min-h-screen bg-black text-white p-6">
            <div className="max-w-4xl mx-auto space-y-6">

                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <MessageCircle className="w-8 h-8" />
                        WhatsApp Dashboard
                    </h1>

                    <p className="text-zinc-400 mt-2">
                        Send and view WhatsApp messages
                    </p>
                </div>

                <Card className="bg-zinc-900 border-zinc-800">
                    <CardContent className="p-6">
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            <Input
                                value={phoneNumber}
                                onChange={(e) =>
                                    setPhoneNumber(e.target.value)
                                }
                                type="text"
                                placeholder="Enter phone number"
                                className="bg-zinc-800 border-zinc-700 text-white"
                            />

                            <Input
                                value={message}
                                onChange={(e) =>
                                    setMessage(e.target.value)
                                }
                                type="text"
                                placeholder="Type your message..."
                                className="bg-zinc-800 border-zinc-700 text-white"
                            />

                            <Button
                                disabled={sending}
                                className="w-full"
                                type="submit"
                            >
                                <Send className="w-4 h-4 mr-2" />

                                {sending
                                    ? 'Sending...'
                                    : 'Send Message'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-semibold">
                                Messages
                            </h2>

                            <Button
                                variant="outline"
                                onClick={fetchMessages}
                            >
                                Refresh
                            </Button>
                        </div>

                        <div className="space-y-3 max-h-[500px] overflow-y-auto">
                            {loading ? (
                                <p className="text-zinc-400">
                                    Loading messages...
                                </p>
                            ) : messages.length > 0 ? (
                                messages.map((msg: any, index) => (
                                    <div
                                        key={index}
                                        className="bg-zinc-800 p-4 rounded-xl border border-zinc-700"
                                    >
                                        <p className="text-sm text-zinc-400">
                                            ID: {msg.id}
                                        </p>

                                        <p className="mt-2">
                                            {msg?.text?.body ||
                                                'No text message'}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-zinc-500">
                                    No messages found
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}