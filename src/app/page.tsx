import Image from "next/image";
import * as Dialog from '@radix-ui/react-dialog';

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between max-w-5xl w-full !my-5">
        <Image 
          src="/logo.svg" 
          width={143} 
          height={38.5}
          alt="Blog da Rocketseat"
          priority
        />

        <nav>
          <a 
            href="https://github.com/danielgorgonha" 
            aria-label="Visitar perfil no Github"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            <svg 
              aria-hidden="true" 
              stroke="currentColor" 
              fill="currentColor" 
              strokeWidth="0" 
              viewBox="0 0 512 512" 
              height="28" 
              width="28" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M256 32C132.3 32 32 134.9 32 261.7a229.3 229.3 0 0 0 153.2 217.9c1.4.3 2.6.4 3.8.4 8.3 0 11.5-6.1 11.5-11.4l-.3-39.1c-8.4 1.9-15.9 2.7-22.6 2.7-43.1 0-52.9-33.5-52.9-33.5-10.2-26.5-24.9-33.6-24.9-33.6-19.5-13.7-.1-14.1 1.4-14.1h.1c22.5 2 34.3 23.8 34.3 23.8 11.2 19.6 26.2 25.1 39.6 25.1a63 63 0 0 0 25.6-6c2-14.8 7.8-24.9 14.2-30.7-49.7-5.8-102-25.5-102-113.5 0-25.1 8.7-45.6 23-61.6a84.6 84.6 0 0 1 2.2-60.8s1.6-.5 5-.5c8.1 0 26.4 3.1 56.6 24.1a209.8 209.8 0 0 1 112.2 0c30.2-21 48.5-24.1 56.6-24.1 3.4 0 5 .5 5 .5a84.6 84.6 0 0 1 2.2 60.8 90.3 90.3 0 0 1 23 61.6c0 88.2-52.4 107.6-102.3 113.3 8 7.1 15.2 21.1 15.2 42.5 0 30.7-.3 55.5-.3 63 0 5.4 3.1 11.5 11.4 11.5 1.2 0 2.6-.1 4-.4A229.2 229.2 0 0 0 480 261.7C480 134.9 379.7 32 256 32z" stroke="none"/>
            </svg>
          </a>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">      
        <article className="prose prose-invert prose-lg max-w-none">
          <header className="mb-12 flex flex-col">
            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
              Desenvolvendo uma web acessível
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Protocolos e diretrizes orientam o desenvolvimento de tecnologias acessíveis, mas é preciso olhar para além de tudo isso
            </p>
            
            <div className="flex items-center text-sm text-gray-400 mb-8">
              <time dateTime="2024-01-15">15 de janeiro de 2024</time>
              <span className="mx-3">•</span>
              <span>5 min de leitura</span>
            </div>
          </header>
          <br />
          <div className="space-y-6 text-gray-200 leading-relaxed text-lg max-w-none">
            <p className="text-justify">
              Acessibilidade se tornou uma tendência no ecossistema tecnológico mundial, diversas empresas passaram a adotar critérios de desenvolvimento acessível em seus projetos — por uma questão prática ou por exigências legais —, no entanto, ainda faltam recursos e consciência do que de fato é inclusivo na internet para pessoas com deficiências.
            </p>

            <p className="text-justify">
              Para abordar este tema, é preciso ter uma perspectiva cultural sobre o assunto, não encará-lo apenas na ótica técnica ou prática. Acessibilidade passou a ser vista como um desafio (ou tendência) para o ecossistema tech e não como filosofia natural daquilo que condiz com os princípios básicos da web: acessível para humanos. Tal afirmação está na W3C.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-6">
              O que é acessibilidade, afinal?
            </h2>
            
            <p className="text-justify">
              Acessibilidade web significa que pessoas com deficiência podem usar a web. Mais especificamente, a acessibilidade web significa que pessoas com deficiência podem perceber, entender, navegar, interagir e contribuir para a web.
            </p>
          </div>
        </article>
      
        <div className="mt-12 p-6 bg-gray-800/50 rounded-lg border border-gray-700">
          <audio 
            src="/audio.mp3" 
            controls 
            className="w-full"
            aria-label="Áudio do artigo sobre acessibilidade web"
          >
            Seu navegador não suporta o elemento de áudio.
          </audio>
        </div>
      </main>

      <footer className="flex items-center justify-between max-w-5xl w-full !my-5">
        <Image 
          src="/logo.svg" 
          width={143} 
          height={38.5}
          alt="Blog da Rocketseat" 
        />

        <nav aria-label="Rodapé">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button 
                type="button"
                className="px-8 py-4 rounded text-purple-300 bg-transparent hover:bg-purple-400/10 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Termos de uso
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/50" />
              <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded text-gray-800 max-w-md w-full mx-4">
                <Dialog.Title className="text-xl font-bold mb-4">
                  Termos de uso
                </Dialog.Title>
                <Dialog.Description className="mb-6">
                  Esses são os termos de uso do nosso blog sobre acessibilidade web.
                </Dialog.Description>
                <Dialog.Close asChild>
                  <button 
                    className="w-full px-5 py-3 bg-purple-500 text-white font-bold rounded hover:bg-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
                  >
                    Fechar
                  </button>
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </nav>
      </footer>
    </div>
  );
}
