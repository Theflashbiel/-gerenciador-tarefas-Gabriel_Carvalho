import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const logInterceptor: HttpInterceptorFn = (req, next) => {
  const inicio = Date.now();

  return next(req).pipe(
    tap({
      next: evento => {
        if (evento instanceof HttpResponse) {
          const tempo = Date.now() - inicio;
          console.log(`✅ ${req.method} ${req.url} → ${evento.status} (${tempo} ms)`);
        }
      },
      error: erro => {
        const tempo = Date.now() - inicio;
        console.error(`❌ ${req.method} ${req.url} → ${erro.status} (${tempo} ms)`);
      },
    }),
  );
};