import React, { useEffect, useState } from 'react';
import { listarProdutos } from './servicos/api.js';
 
export default function Aplicacao() {
    const [produtos, definirProdutos] = useState([]);
    const [erro, definirErro] = useState('');
    const [carregando, definirCarregando] = useState(true);
 
    useEffect(() => {
        const controle = new AbortController();
        listarProdutos(controle.signal)
            .then(definirProdutos)
            .catch(falha => {
                if (falha.name !== 'AbortError') {
                    definirErro(falha.message);
                }
            })
            .finally(() => {
                if (!controle.signal.aborted) {
                    definirCarregando(false);
                }
            });
        return () => controle.abort();
    }, []);
 
    return (
        <main>
            <h1>Catálogo da API</h1>
            {carregando && <p role="status">Carregando…</p>}
            {erro && <p role="alert">{erro}</p>}
            <ul>
                {produtos.map(produto => (
                    <li key={produto.id}>
                        {produto.nome} — {produto.categoria}
                    </li>
                ))}
            </ul>
        </main>
    );
}
