'use server'
import { WhatsAppClient } from "@kapso/whatsapp-cloud-api";
import { access } from "fs";
export async function sendMessage(phoneNumber: string, message: string) {
    const client = new WhatsAppClient({
        accessToken: process.env.WHATSAPP_TOKEN!,
        // or route via Kapso proxy:
        // baseUrl: "https://api.kapso.ai/meta/whatsapp",
        // kapsoApiKey: process.env.KAPSO_API_KEY,
    });

    const result = await client.messages.sendText({
        phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID!,
        to: phoneNumber,
        body: message as string,
    })

    return result;
}



export async function getMessages() {
    const client = new WhatsAppClient({
        accessToken: process.env.WHATSAPP_TOKEN!,
    });
    const history = await client.messages.query({
        phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID!,
        direction: "inbound",
        since: "2025-01-01T00:00:00Z",
        limit: 50,
    });
    return history;

}