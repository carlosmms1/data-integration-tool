"use server";

export async function processCsv(formData: FormData) {
  const file = formData.get("file") as File;
  if (!file) {
    return { success: false, message: "No file uploaded!" };
  }

  const res = await fetch("http://localhost:8000/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    return { success: false, message: "Failed to upload file!" };
  }

  const body = await res.json();
  return { success: true, data: body };
}
