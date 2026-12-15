import type { APIRoute } from "astro";
import { Resend } from "resend";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const submissionsByIp = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const cf = request.headers.get("cf-connecting-ip");
  if (cf) return cf;
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (submissionsByIp.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  list.push(now);
  submissionsByIp.set(ip, list);
  return list.length > RATE_LIMIT_MAX;
}

function sanitize(value: string, maxLen: number): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ALLOWED_PLANS = new Set(["Gratis", "Pro", "Enterprise"]);

export const POST: APIRoute = async ({ request }) => {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return new Response(JSON.stringify({ ok: false, error: "Demasiados intentos. Inténtalo en unos minutos." }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      });
    }

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.includes("application/x-www-form-urlencoded") && !contentType.includes("multipart/form-data")) {
      return new Response(JSON.stringify({ ok: false, error: "Tipo de contenido no permitido." }), {
        status: 415,
        headers: { "Content-Type": "application/json" },
      });
    }

    const formData = await request.formData();

    // Honeypot: campo oculto que los bots suelen llenar
    const website = sanitize(String(formData.get("website") ?? ""), 200);
    if (website.length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const nombre = sanitize(String(formData.get("nombre") ?? ""), 120);
    const correo = sanitize(String(formData.get("correo") ?? ""), 254);
    const empresa = sanitize(String(formData.get("empresa") ?? ""), 160);
    const planInteres = sanitize(String(formData.get("plan_interes") ?? ""), 40);
    const mensaje = sanitize(String(formData.get("mensaje") ?? ""), 2000);
    const terminos = formData.get("terminos") === "on" || formData.get("terminos") === "true";

    if (!nombre || nombre.length < 2) {
      return new Response(JSON.stringify({ ok: false, error: "Nombre inválido." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!isValidEmail(correo)) {
      return new Response(JSON.stringify({ ok: false, error: "Correo inválido." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!ALLOWED_PLANS.has(planInteres)) {
      return new Response(JSON.stringify({ ok: false, error: "Plan de interés inválido." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!mensaje || mensaje.length < 10) {
      return new Response(JSON.stringify({ ok: false, error: "Mensaje demasiado corto." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!terminos) {
      return new Response(JSON.stringify({ ok: false, error: "Debes aceptar la política de datos." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = import.meta.env.RESEND_API_KEY;
    const contactTo = import.meta.env.CONTACT_TO;
    const contactFrom = import.meta.env.CONTACT_FROM ?? "StockTech <onboarding@resend.dev>";

    if (!apiKey || !contactTo) {
      console.error("Faltan variables de entorno: RESEND_API_KEY o CONTACT_TO");
      return new Response(JSON.stringify({ ok: false, error: "El formulario no está configurado en el servidor." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const resend = new Resend(apiKey);
    const safeNombre = escapeHtml(nombre);
    const safeCorreo = escapeHtml(correo);
    const safeEmpresa = escapeHtml(empresa || "No especificada");
    const safePlan = escapeHtml(planInteres);
    const safeMensaje = escapeHtml(mensaje).replace(/\n/g, "<br>");

    const { error } = await resend.emails.send({
      from: contactFrom,
      to: [contactTo],
      replyTo: correo,
      subject: `Nuevo contacto (${planInteres}) - ${nombre}`,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${safeNombre}</p>
        <p><strong>Correo:</strong> ${safeCorreo}</p>
        <p><strong>Empresa:</strong> ${safeEmpresa}</p>
        <p><strong>Plan de interés:</strong> ${safePlan}</p>
        <p><strong>Mensaje:</strong><br>${safeMensaje}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return new Response(JSON.stringify({ ok: false, error: "No se pudo enviar el mensaje." }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return new Response(JSON.stringify({ ok: false, error: "Error interno." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
