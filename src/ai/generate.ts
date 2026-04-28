import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-lite"
});

export async function generateText({
    title,
    price,
    obs,
}: {
    title: string;
    price: string;
    obs: string;
}) {
    const prompt = `
Você é uma cabeleireira experiente que vende produtos para suas clientes no WhatsApp.

Você não está escrevendo um texto de marketing.
Você está mandando uma recomendação direta no grupo de clientes.

Você fala de forma simples, confiante e natural, como alguém que já usa o produto no salão.

DADOS DO PRODUTO:
Nome: ${title}
Preço: R$ ${price}
Observação: ${obs || "nenhuma"}

REGRAS:
- linguagem natural de WhatsApp (como mensagem mesmo)
- nada de formato “artigo” ou “ficha técnica”
- frases curtas
- sem exagero ou promessa milagrosa
- parecer recomendação real, não propaganda
- autoridade vem da experiência prática

FORMATO:

✨ Nome do produto

 - Eu indico esse produto porque:
(fala simples explicando benefício real e prático)

💰 Valor: R$ ${price}

 - Indico pra quem:
(tipo de cabelo ou situação real)

 - Comentário pessoal:
(opinião de quem já usou, direta e confiante)

${obs ? " Obs: " + obs : ""}
`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
}