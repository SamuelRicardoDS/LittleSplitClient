'use client';
export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold ">
        Rachadinha
      </h1>
      <button 
      onClick={() => {
        window.location.href = '/login';
      }}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Entrar
      </button>
    </div>
  );
}
