import assert from 'node:assert';
import { fazerLogin } from '../src/usuarios.js';

describe('Testes da função fazerLogin', function () {

    it('Login com sucesso', function () {

        const resultado = fazerLogin(
            'marcela.ramos',
            '030788'
        );

        assert.equal(
            resultado,
            'Login realizado com sucesso'
        );
    });


    it('Credenciais invalidas', function () {

        const resultado = fazerLogin(
            'marcela.ramos',
            'teste'
        );

        assert.equal(
            resultado,
            'Senha incorreta'
        );
    });


    it('usuario expirado', function () {

        const resultado = fazerLogin(
            'pedro.silva',
            '12345'
        );

        assert.equal(
            resultado,
            'Renove seu login'
        );
    });

    it('Usuário não encontrado', function () {

        const resultado = fazerLogin(
            'naoexiste@email.com',
            '3214'
        );

        assert.equal(
            resultado,
            'Usuário não encontrado'
        );
    });

});
