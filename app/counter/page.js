import Counter from '../../components/Counter';

export default function CounterPage() {
  return (
    <div>
      <h1>Counters</h1>
      <Counter increment={1} buttonColor="green" />
      <Counter increment={2} buttonColor="red" />
    </div>
  );
}