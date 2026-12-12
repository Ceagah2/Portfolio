import { z } from "zod";
import { tr } from "./portfolio";
export const fields = {
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  message: z.string().trim().min(1).max(2000),
};
export type Message = Record<keyof typeof fields, string>;
export const copy = {
  title: tr("Vamos conversar?", "Let’s talk", "¿Hablamos?"),
  name: tr("Seu nome", "Your name", "Tu nombre"),
  email: tr("Seu e-mail", "Your email", "Tu correo electrónico"),
  message: tr("Mensagem", "Message", "Mensaje"),
  intro: tr(
    "Me conta um pouco da sua ideia.",
    "Tell me a little about your idea.",
    "Cuéntame un poco sobre tu idea.",
  ),
  required: tr(
    "Todos os campos são obrigatórios.",
    "All fields are required.",
    "Todos los campos son obligatorios.",
  ),
  invalid: {
    name: tr("Informe seu nome.", "Enter your name.", "Escribe tu nombre."),
    email: tr(
      "Informe um e-mail válido.",
      "Enter a valid email address.",
      "Escribe un correo válido.",
    ),
    message: tr(
      "Escreva uma mensagem.",
      "Write a message.",
      "Escribe un mensaje.",
    ),
  },
  privacy: tr(
    "A verificação usa hCaptcha. Ao enviar, seus dados passam pelo Web3Forms para que eu possa responder por e-mail.",
    "Verification uses hCaptcha. When you send, Web3Forms forwards your details so I can reply by email.",
    "La verificación usa hCaptcha. Al enviar, Web3Forms transmite tus datos para que pueda responder por correo.",
  ),
  unavailable: tr(
    "O formulário está indisponível. Você pode me encontrar no GitHub.",
    "The form is unavailable. You can find me on GitHub.",
    "El formulario no está disponible. Puedes encontrarme en GitHub.",
  ),
  verify: tr(
    "Iniciar verificação",
    "Start verification",
    "Iniciar verificación",
  ),
  retry: tr(
    "Repetir verificação",
    "Retry verification",
    "Reintentar verificación",
  ),
  submit: tr("Enviar mensagem", "Send message", "Enviar mensaje"),
  sending: tr("Enviando…", "Sending…", "Enviando…"),
  missing: tr(
    "Conclua a verificação antes de enviar.",
    "Complete verification before sending.",
    "Completa la verificación antes de enviar.",
  ),
  expired: tr(
    "A verificação expirou. Verifique novamente.",
    "Verification expired. Please verify again.",
    "La verificación caducó. Verifica de nuevo.",
  ),
  blocked: tr(
    "A verificação falhou. Tente novamente ou use o GitHub.",
    "Verification failed. Try again or use GitHub.",
    "La verificación falló. Inténtalo de nuevo o usa GitHub.",
  ),
  success: tr(
    "O serviço recebeu sua mensagem. Obrigado!",
    "The service accepted your message. Thank you!",
    "El servicio recibió tu mensaje. ¡Gracias!",
  ),
  error: tr(
    "Não foi possível confirmar o envio. Verifique novamente e tente enviar.",
    "Could not confirm submission. Verify again and retry.",
    "No se pudo confirmar el envío. Verifica de nuevo e inténtalo otra vez.",
  ),
  timeout: tr(
    "O tempo de espera acabou. Não consegui confirmar o envio. Confira antes de tentar novamente.",
    "The request timed out. Delivery is unconfirmed. Check before retrying.",
    "Se agotó el tiempo. No se pudo confirmar el envío. Comprueba antes de volver a intentarlo.",
  ),
};
export async function send(message: Message, token: string, key: string) {
  if (!token.trim() || !key.trim()) return "error";
  const controller = new AbortController();
  const signal = controller.signal;
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: key,
        subject: "ceagah.dev · Contato",
        name: fields.name.parse(message.name),
        email: fields.email.parse(message.email),
        message: fields.message.parse(message.message),
        "h-captcha-response": token,
      }),
    });
    if (!response.ok) return "error";
    const data: unknown = await response.json();
    return z.object({ success: z.literal(true) }).safeParse(data).success
      ? "success"
      : "error";
  } catch {
    return signal.aborted ? "timeout" : "error";
  } finally {
    clearTimeout(timer);
  }
}
