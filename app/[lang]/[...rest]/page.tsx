import { notFound } from "next/navigation";

/* Unknown paths get the localized 404 instead of the framework's bare one. */
export default function CatchAll() {
  notFound();
}
