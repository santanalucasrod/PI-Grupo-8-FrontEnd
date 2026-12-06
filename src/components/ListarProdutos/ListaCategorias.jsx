import { useCallback, useEffect, useRef, useState } from 'react';
import CardProduto from './CardProduto';
import styles from './ListaCategorias.module.css';

export default function ListaCategorias({ titulo, produtos, onProductClick }) {
  const trilhoRef = useRef(null);
  const produtosRef = useRef(null);
  const [setas, setSetas] = useState({ esquerda: false, direita: false });

  const atualizarSetas = useCallback(() => {
    const { scrollLeft, scrollWidth, clientWidth } = trilhoRef.current;
    // scrollLeft pode ser fracionário, enquanto as larguras são arredondadas.
    const esquerda = scrollLeft > 1;
    const direita = scrollWidth - clientWidth - scrollLeft > 1;

    setSetas((atuais) => atuais.esquerda === esquerda && atuais.direita === direita
      ? atuais
      : { esquerda, direita });
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(atualizarSetas);
    observer.observe(trilhoRef.current);
    observer.observe(produtosRef.current);

    return () => observer.disconnect();
  }, [atualizarSetas]);

  function rolar(distancia) {
    trilhoRef.current.scrollBy({ left: distancia });
  }

  return (
    <div className={styles.categoria_container}>
      <h2 className={styles.titulo_categoria}>{titulo}</h2>
      <div className={styles.wrapper_trilho}>
        {setas.esquerda && (
          <button type="button" aria-label={`Ver produtos anteriores de ${titulo}`} className={`${styles.seta} ${styles.seta_esquerda}`} onClick={() => rolar(-300)}>
            &#10094;
          </button>
        )}
        <div className={styles.trilho_produtos} ref={trilhoRef} onScroll={atualizarSetas}>
          <div className={styles.produtos} ref={produtosRef}>
            {produtos.map((produto) => (
              <CardProduto
                id={produto.id}
                key={produto.id}
                pathFt={produto.pathFt}
                nome={produto.nome}
                preco={produto.preco}
                onClick={() => onProductClick?.(produto)}
              />
            ))}
          </div>
        </div>
        {setas.direita && (
          <button type="button" aria-label={`Ver próximos produtos de ${titulo}`} className={`${styles.seta} ${styles.seta_direita}`} onClick={() => rolar(300)}>
            &#10095;
          </button>
        )}
      </div>
    </div>
  );
}
