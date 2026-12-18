import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound">
      <h1>404</h1>
      <p>Page not found / ページが見つかりませんでした</p>
      <Link href="/ja" className="btn btn-primary">ホームへ戻る</Link>
    </div>
  );
}
