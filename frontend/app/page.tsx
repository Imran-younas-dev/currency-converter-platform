import { APP_NAME } from '@/constants';

export default function HomePage() {
  return (
    <section className="row justify-content-center">
      <div className="col-lg-8">
        <h1 className="h2 mb-3">{APP_NAME}</h1>
        <p className="lead app-muted mb-0">
          Architecture scaffolding is ready. Currency conversion features will be added in a later
          iteration.
        </p>
      </div>
    </section>
  );
}
