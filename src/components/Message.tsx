export function Message({ contenu }: {contenu: string}) {
  return (
    <div className="p-1.5 my-2.5 bg-blue-100">
      <p>{contenu}</p>
    </div>
  )
}
