import { Link } from "react-router";

export function NotFoundPage(){
    return(
        <section className="not-found" aria-labelledby="not-found-title">
            <h1 id="not-found-title" className="not-found__title">
                Sayfa Bulunamadı
            </h1>
            <p className="not-found__description">
                Aradığınız adres mevcut değil.
            </p>
            <Link to='/' className="not-found__link">
                Görevlere dön
            </Link>
        </section>
    )
}