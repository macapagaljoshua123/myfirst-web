import './App.css';
import Header from './component/Header'
import Footer from './component/Footer'

function App() {
  
  const firstName = 'Joshua';
  const lastName = 'Macapagal';
  const students = 
  
[
  {
    firstName: 'Joshua',
    lastName: 'Macapagal',
    age: 22, 
  },
  {
    firstName: 'Berhamin',
    lastName: 'De Ocampo',
    age: 21, 
  },
  {
    firstName: 'Paul Nerie',
    lastName: 'Aguirre',
    age: 21, 
  }


]

  const arr = [1,2,3,4,5]


  return (
    <>
    <Header />
    <main>
    <h1>Hello {firstName} {lastName}</h1>
    {arr.map((num => <p> {num * 5} </p>))}
    {students.map((s => <p> {s.firstName} {s.lastName} </p>))}
    </main>
    <Footer />
    </>
  );
}

export default App;
