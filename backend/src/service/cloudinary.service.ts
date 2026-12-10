import cloudinary from "../config/cloudinary";

export function enviarImagemCloudinary(buffer: Buffer) {
    return new Promise<{ url: string; publicId: string }>((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "falkor/anuncios",
                resource_type: "image"
            },
            (error, resultado) => {

                if (error || !resultado) {
                    return reject(error || new Error("ERRO_AO_ENVIAR_IMAGEM"));
                }

                resolve({
                    url: resultado.secure_url,
                    publicId: resultado.public_id
                });
            }
        );

        stream.end(buffer);
    });
}

export async function excluirImagemCloudinary(publicId: string) {
    return cloudinary.uploader.destroy(publicId);
}