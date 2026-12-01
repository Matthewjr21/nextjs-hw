import Counter from '../../components/Counter';

export default function CounterPage() {
  return (
    <div style={{ backgroundColor: 'white', minHeight: '100vh', color: 'black', padding: '20px' }}>
      <h1 style={{ color: 'black' }}>Counters</h1>
      <Counter increment={1} buttonColor="green" />
      <Counter increment={2} buttonColor="red" />
    </div>
  );
}