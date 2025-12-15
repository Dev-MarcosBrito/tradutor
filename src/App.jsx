import Footer from "./components/Footer"
import Header from "./components/Header"
import TextTranslate from "./components/TextTranslate"

function App() {

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <TextTranslate />
      <Footer />
    </main>
  )
}

export default App
