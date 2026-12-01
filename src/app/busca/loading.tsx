export default function Loading() {
  return (
    <div className="pt-6" aria-busy="true" aria-label="Buscando filmes">
      <div className="skeleton h-12 w-80 max-w-full" />
      <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: 10 }, (_, index) => (
          <li key={index}>
            <div className="skeleton aspect-[2/3] w-full" />
            <div className="skeleton mt-3 h-4 w-3/4" />
          </li>
        ))}
      </ul>
    </div>
  );
}
