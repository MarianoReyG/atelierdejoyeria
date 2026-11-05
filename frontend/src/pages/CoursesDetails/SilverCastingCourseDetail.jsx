import React from "react";
import Dibujo from "../../assets/dibujo.jpg";
import { FaWhatsapp } from "react-icons/fa";

function SilverCastingCourseDetail() {
  return (
    <>
      <div className="lg:h-[550px]">
        <img
          src="/silvercasting.png"
          className="h-full w-full object-cover"
          alt=""
        />
      </div>

      <section className="bg-[#f8f7f5] text-[#334155] px-6 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-[65%]">
            <div className="max-w-3xl">
              <h1 className="font-[clashDisplay] font-medium text-3xl lg:text-5xl leading-tight">
                Taller de Fundición y Laminado de Plata
              </h1>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Un taller práctico para aprender a fundir y laminar plata y
                obtener material listo para trabajar. Lo damos junto a Taller
                Tierra Madre.
              </p>
            </div>

            <section className="mt-6 space-y-5 text-gray-700 leading-relaxed">
              {/* <p>
                Algunas técnicas que abordaremos incluyen{" "}
                <strong>
                  calado, soldado, limado, reconstituido y engarces de virola
                </strong>
                , entre otras.
              </p> */}

              <p>
                Durante el curso aprenderemos a preparar y probar la plata antes
                de fundirla, fundirla y laminarla para obtener distintos
                formatos, como chapa, hilo o fleje, según las necesidades de
                cada proyecto.
              </p>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-[clashDisplay] mb-6">Modalidad</h2>

              <ul className="list-disc pl-5 space-y-4 text-gray-700 leading-relaxed">
                <li>Un encuentro de aproximadamente 3 horas.</li>

                <li>
                  Cupo de <strong>6 personas</strong> por fecha.
                </li>

                <li>
                  <strong>
                    Incluye herramientas y todo lo necesario para realizar el
                    taller.
                  </strong>
                </li>

                <li>
                  La plata la traés vos: pueden ser piezas viejas que puedan
                  fundirse o granalla de plata pura. Máximo 30 gramos.
                </li>

                <li>Te llevás el material que obtengas.</li>

                <li>
                  <strong>No se requiere experiencia previa.</strong>
                </li>
              </ul>
            </section>

            <section className="mt-16">
              <h2 className="text-2xl font-[clashDisplay] mb-6">
                Fecha y horario
              </h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                A confirmar.
              </p>
            </section>

            <section className="mt-16 max-w-2xl">
              <h2 className="text-2xl font-[clashDisplay] mb-6">Ubicación</h2>

              <p className="text-gray-700 leading-relaxed">
                <strong>Taller Tierra Madre</strong>, Malabia 1066, Villa
                Crespo, CABA.
              </p>
            </section>
          </div>

          <div className="lg:w-[35%]">
            <div className="lg:sticky lg:top-24">
              <div className="border-l border-gray-300 pl-8">
                <div>
                  <h3 className="text-3xl font-[clashDisplay] leading-tight">
                    Vení a aprender sobre laminado y fundición
                  </h3>
                </div>

                <div className="mt-8">
                  <p className="text-sm text-gray-500 mb-2">Precio</p>

                  <div className="space-y-5">
                    <div>
                      <p className="text-3xl font-medium">$70.000</p>

                      <p className="text-gray-600">(No incluye plata)</p>
                      <p className="mt-5 text-gray-600 leading-relaxed">
                        Reserva: 50 % del valor para asegurar tu lugar. El saldo
                        se abona el día del taller. Podés pagar en efectivo o
                        por transferencia.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-14 flex">
                  <a
                    href="https://wa.me/5491168492381"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#334155] px-7 py-3 hover:bg-[#334155] hover:text-white transition rounded-sm"
                  >
                    <FaWhatsapp className="text-lg" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SilverCastingCourseDetail;
