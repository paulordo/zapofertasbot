import { Context } from "grammy";
import { getSession, resetSession } from "./session";
import { generateText } from "../ai/generate";
import { GROUP_LINK } from "../config";

export async function handleMessage(ctx: Context) {
	const userId = ctx.from!.id;
	const text = ctx.message?.text?.trim() ?? "";
	const session = getSession(userId);

	try {
		if (session.step === "link") {
			if (!text.startsWith("http")) {
				return ctx.reply("📎 Manda o link do produto primeiro.");
			}

			session.link = text;
			session.step = "name";

			return ctx.reply("Qual o nome do produto?");
		}

		if (session.step === "name") {
			session.name = text;
			session.step = "price";

			return ctx.reply("Qual o preço do produto?");
		}

		if (session.step === "price") {
			const value = text.replace(",", ".");

			if (isNaN(Number(value))) {
				return ctx.reply("Me manda só o valor (ex: 89.90)");
			}

			session.price = value;
			session.step = "obs";

			return ctx.reply("Alguma observação? (ou digite 'pular')");
		}

		if (session.step === "obs") {
			const obs = text.toLowerCase() === "pular" ? "" : text;

			const output = await generateText({
				title: session.name!,
				price: session.price!,
				obs,
			});

			const finalOutput =
				`${output}\n\n` +
				`Produto: ${session.link}\n\n` +
				`Link pra entrar no grupo de ofertas: ${GROUP_LINK}`;

			await ctx.reply(finalOutput);

			resetSession(userId);

			return ctx.reply("Quer gerar outro? Manda o link 👇");
		}
	} catch (err) {
		console.error(err);
		resetSession(userId);
		return ctx.reply("Erro ao gerar o post. Tenta novamente.");
	}
}