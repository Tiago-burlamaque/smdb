import prisma from "../lib/prisma.config";

class UsuarioRepository {
    async verificarEmail(email: string) {
        return prisma.usuario.findMany({
            where: {
                email: email
            }
        })
    }

    async verificarUsername(username: string) {
        return prisma.usuario.findMany({
            where: {
                username: username
            }
        })
    }

    async criarUsuario(nome: string, username: string, email: string, senha: string) {
        return prisma.usuario.create({
            data: {
                nome: nome,
                username: username,
                email: email,
                senha: senha
            }
        })
    }
}