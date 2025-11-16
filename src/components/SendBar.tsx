export function SendBar({ handleAction }: { handleAction: (text: string) => void }) {
  function send(formData: FormData) {
    const text = formData.get('send-bar') as string;
    if (text) {
      handleAction(text);
    }
  }

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2">
      <form action={send}>
        <input type="text" name="send-bar" placeholder="Envoyer votre message..." />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  )
}
