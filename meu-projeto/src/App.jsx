import { useEffect, useState } from "react";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

async function apiFetch(path, opts = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(opts.headers || {}),
  };
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
  const text = await res.text();

  try {
    const json = text ? JSON.parse(text) : null;
    if (!res.ok) throw { status: res.status, body: json || text };
    return json;
  } catch (err) {
    if (res.ok) return text;
    throw err;
  }
}

export default function App() {
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);

  const [emprestimos, setEmprestimos] = useState({ itens: [], total: 0 });
  const [message, setMessage] = useState(null);

  // Buscar os livros
  useEffect(() => {
    (async () => {
      try {
        const res = await apiFetch("/livros", { method: "GET" });
        if (res && res.length > 0) {
          setLivros(res);
        } else {
          setLivros([
            {
              _id: "1",
              nome: "O Senhor dos Anéis",
              autor: "J.R.R. Tolkien",
              capa: "https://m.media-amazon.com/images/I/81t2CVWEsUL.jpg"
            },
            {
              _id: "2",
              nome: "1984",
              autor: "George Orwell",
              capa: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg"
            }
          ]);
        }
      } catch (err) {
        console.error("Erro ao buscar livros", err);
        setLivros([
          {
            _id: "1",
            nome: "Onze anéis: A alma do sucesso",
            autor: "Phil Jackson e Hugh Delehanty",
            capa: "https://m.media-amazon.com/images/I/71mMvCabshL._SY425_.jpg"
          },
          {
            _id: "2",
            nome: "Harry Potter e a Câmara Secreta",
            autor: "J.K. Rowling ",
            capa: "https://m.media-amazon.com/images/I/81jbivNEVML._SY425_.jpg"
          },
           {
            _id: "3",
            nome: "Harry Potter e o Enigma do Príncipe",
            autor: "J.K. Rowling ",
            capa: "https://m.media-amazon.com/images/I/81yFIh1yoZL._SY425_.jpg"
          },
           {
            _id: "4",
            nome: "Café com Deus Pai",
            autor: "Júnior Rostirola",
            capa: "https://m.media-amazon.com/images/I/5109YEIX0kL._SY425_.jpg"
          },
           {
            _id: "5",
            nome: "The Mamba Mentality: How I Play",
            autor: "Kobe Bryant",
            capa: "https://m.media-amazon.com/images/I/A1z7ywkr2wL._AC_UF1000,1000_QL80_.jpg"
          },
           {
            _id: "6",
            nome: "O Senhor dos Anéis: O retorno do rei",
            autor: "Ronald Kyrmse",
            capa: "https://m.media-amazon.com/images/I/71+4uDgt8JL._SY466_.jpg"
          },
           { h
            _id: "7",
            nome: "Dragon Ball Super Vol. 4",
            autor: "Akira Toriyama",
            capa: "https://m.media-amazon.com/images/I/912mDCs7doL._SY466_.jpg"
          },
           {
            _id: "8",
            nome: "Minha Luta",
            autor: "Adolf Hitler",
            capa: "https://media.gazetadopovo.com.br/2015/12/5dd19e0e6ee62b58a1171ae2e5640788-gpMedium.jpg"
          },
        ]);
        setMessage("Carregando livros padrão (offline).");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  /// Emprestar livro
  function adicionarEmprestimo(livro) {
    const existe = emprestimos.itens.find(i => i.livroId === livro._id);
    let novosItens;

    if (existe) {
      novosItens = emprestimos.itens.map(i =>
        i.livroId === livro._id
          ? { ...i, quantidade: i.quantidade + 1 }
          : i
      );
    } else {
      novosItens = [
        ...emprestimos.itens,
        {
          livroId: livro._id,
          nome: livro.nome,
          autor: livro.autor,
          quantidade: 1,
          capa: livro.capa
        }
      ];
    }

    setEmprestimos({ itens: novosItens });
    setMessage("Livro adicionado aos empréstimos!");
  }

  function removerEmprestimo(livroId) {
    const novosItens = emprestimos.itens.filter(i => i.livroId !== livroId);
    setEmprestimos({ itens: novosItens });
    setMessage("Livro removido dos empréstimos.");
  }

  function finalizarEmprestimo() {
    setEmprestimos({ itens: [] });
    setMessage("Empréstimo concluido!");
  }

  return (
    <div className="app-root">
      <header className="header">
        <h1>Biblioteca de Kalos</h1>
      </header>

      <main className="main">
        {message && (
          <div className="message">
            <span>{message}</span>
            <button className="x" onClick={() => setMessage(null)}>×</button>
          </div>
        )}

        <section className="catalog">
          <h2>Livros</h2>
          {loading ? <p>Carregando...</p> : (
            <div className="grid">
              {livros.map(l => (
                <div key={l._id} className="card">
                  <img src={l.capa} alt={l.nome} className="cover" />
                  <h3>{l.nome}</h3>
                  <p className="author">{l.autor}</p>

                  <div className="card-actions">
                    <button onClick={() => adicionarEmprestimo(l)} className="btn">
                      Emprestar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="sidebar">
          <h3>Empréstimos</h3>
          {emprestimos.itens.length ? (
            <>
              <ul>
                {emprestimos.itens.map(item => (
                  <li key={item.livroId} className="cart-item">
                    <img src={item.capa} alt={item.nome} className="mini" />
                    <div>
                      <strong>{item.nome}</strong>
                      <div className="small">{item.autor}</div>
                      <div className="small">Qtd: {item.quantidade}</div>
                    </div>

                    <button
                      className="btn small danger"
                      onClick={() => removerEmprestimo(item.livroId)}
                    >
                      Remover
                    </button>
                  </li>
                ))}
              </ul>

              <div className="cart-actions">
                <button className="btn primary" onClick={finalizarEmprestimo}>
                  Finalizar Empréstimo
                </button>
              </div>
            </>
          ) : (
            <p>Nenhum livro emprestado.</p>
          )}
        </aside>
      </main>
    </div>
  );
}
