import jwt from "jsonwebtoken";

type DadosToken = {
    id: string;
};

export function refreshTokenService(tokenRefresh: string) {
    
    const refreshTokenVerificado = jwt.verify(tokenRefresh, process.env.REFRESH_SECRET ?? "") as DadosToken;

    const token = jwt.sign({ id: refreshTokenVerificado.id }, process.env.JWT_SECRET ?? "", { expiresIn: "10m" });

    return { token };
}