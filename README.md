# 🌐 React A11y - Blog de Acessibilidade Web

Um projeto moderno de blog focado em **acessibilidade web**, desenvolvido com Next.js 15, React 19 e Tailwind CSS. Este projeto implementa as melhores práticas de acessibilidade e serve como exemplo de como criar interfaces web inclusivas.

## ✨ Características

### 🎯 **Acessibilidade Completa**
- ✅ **Testes automáticos** com `@axe-core/react`
- ✅ **Navegação por teclado** funcional
- ✅ **Contraste otimizado** (WCAG AA)
- ✅ **Estrutura semântica** HTML adequada
- ✅ **Atributos ARIA** corretos
- ✅ **Foco visível** customizado
- ✅ **Redução de movimento** para usuários sensíveis

### 🎨 **Design Moderno**
- 🌙 **Tema escuro** profissional
- 📱 **Layout responsivo** otimizado
- 🎭 **Tipografia** legível e hierárquica
- 🎵 **Player de áudio** estilizado
- 🎪 **Modal acessível** com Radix UI

### 🚀 **Tecnologias**
- **Next.js 15** com App Router
- **React 19** com componentes funcionais
- **Tailwind CSS v4** para styling
- **Radix UI** para componentes acessíveis
- **TypeScript** para type safety

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- pnpm (recomendado)

### Passos

1. **Clone o repositório**
```bash
git clone git@github.com:danielgorgonha/react-a11y.git
cd react-a11y
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Execute o servidor de desenvolvimento**
```bash
pnpm dev
```

4. **Abra no navegador**
```
http://localhost:3000
```

## 🧪 Testes de Acessibilidade

O projeto inclui testes automáticos de acessibilidade que são executados em modo de desenvolvimento:

- **@axe-core/react**: Auditoria automática de acessibilidade
- **Relatórios no console**: Verifique o DevTools para relatórios detalhados
- **Conformidade WCAG**: Atende aos padrões WCAG 2.1 AA

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css          # Estilos globais e acessibilidade
│   ├── layout.tsx           # Layout principal com provider
│   └── page.tsx             # Página principal do blog
├── components/
│   └── AccessibilityProvider.tsx  # Provider de testes de acessibilidade
└── utils/
    └── axeAccessibilityReporter.ts  # Configuração do axe-core
```

## 🎯 Funcionalidades de Acessibilidade

### 🔍 **Testes Automáticos**
```tsx
// Execução automática em desenvolvimento
<AccessibilityProvider>
  {children}
</AccessibilityProvider>
```

### ⌨️ **Navegação por Teclado**
- **Tab**: Navegação sequencial
- **Enter**: Ativação de links e botões
- **Escape**: Fechamento de modais
- **Foco visível**: Indicadores claros

### 🎨 **Contraste e Legibilidade**
- **Contraste 4.5:1** mínimo (WCAG AA)
- **Tipografia otimizada** para leitura
- **Espaçamento adequado** entre elementos
- **Cores acessíveis** para todos os usuários

### 🎭 **Componentes Acessíveis**
- **Modal**: Gerenciamento de foco e escape
- **Links**: Texto descritivo e aria-labels
- **Botões**: Estados visuais claros
- **Formulários**: Labels e validação adequada

## 📚 Conteúdo do Blog

O projeto inclui um artigo completo sobre acessibilidade web:

- **Título**: "Desenvolvendo uma web acessível"
- **Conteúdo**: Perspectivas sobre acessibilidade no ecossistema tech
- **Mídia**: Player de áudio com fallback
- **Metadados**: Data e tempo de leitura

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Instale a CLI da Vercel
npm i -g vercel

# Deploy
vercel
```

### Outras Plataformas
- **Netlify**: Compatível com Next.js
- **Railway**: Deploy simples
- **Docker**: Containerização disponível

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

## 📖 Recursos de Acessibilidade

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [WebAIM Resources](https://webaim.org/)
- [React A11y Best Practices](https://reactjs.org/docs/accessibility.html)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Daniel Gorgonha**
- GitHub: [@danielgorgonha](https://github.com/danielgorgonha)
- LinkedIn: [Daniel Gorgonha](https://linkedin.com/in/danielgorgonha)

---

⭐ **Se este projeto foi útil, considere dar uma estrela!** ⭐