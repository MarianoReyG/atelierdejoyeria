import React from "react";
import Dibujo from "../../assets/dibujo.jpg";
import { FaWhatsapp } from "react-icons/fa";

function Workshop() {
  return (
    <>
      <div className="lg:h-[550px]">
        <img
          src="/workshop.jpeg"
          className="h-full w-full object-cover"
          alt=""
        />
      </div>

      <section className="bg-[#f8f7f5] text-[#334155] px-6 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-[65%]">
            <div className="max-w-3xl">
              <h1 className="font-[clashDisplay] font-medium text-3xl lg:text-5xl leading-tight">
                Workshop de Joyería para compartir
              </h1>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Abro el taller para ustedes, para que puedan trabajar a su ritmo
                y compartir la experiencia de hacer sus propias joyas.
              </p>
            </div>

            <section className="mt-14">
              <h2 className="text-2xl font-[clashDisplay] mb-6">Modalidad</h2>

              <ul className="list-disc pl-5 space-y-4 text-gray-700 leading-relaxed">
                <li>Un encuentro de aproximadamente 3 horas.</li>

                <li>Workshop exclusivo para 2 o 3 personas</li>

                <li>
                  Incluye herramientas y materiales (alpaca, cobre o bronce).
                </li>

                <li>
                  Cada persona realiza su propia pieza: un anillo u otra joya
                  sencilla.
                </li>

                <li>
                  Van aprendiendo las técnicas mientras trabajan y, al
                  finalizar, cada uno se lleva su pieza.
                </li>

                <li>
                  <strong>
                    La fecha y el horario se coordinan según disponibilidad.
                  </strong>
                </li>
              </ul>
            </section>

            <section className="mt-16">
              <h2 className="text-2xl font-[clashDisplay] mb-6">
                Fecha y horario
              </h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                A coordinar.
              </p>
            </section>

            <section className="mt-16 max-w-2xl">
              <h2 className="text-2xl font-[clashDisplay] mb-6">Ubicación</h2>

              <p className="text-gray-700 leading-relaxed">
                El taller está en Constitución, sobre Av. San Juan entre San
                José y Santiago del Estero, a metros de la estación San José del
                Subte E.
              </p>
            </section>
          </div>

          <div className="lg:w-[35%]">
            <div className="lg:sticky lg:top-24">
              <div className="border-l border-gray-300 pl-8">
                <div>
                  <h3 className="text-3xl font-[clashDisplay] leading-tight">
                    Vení a crear tu primera joya
                  </h3>
                </div>

                <div className="mt-8">
                  <p className="text-sm text-gray-500 mb-2">Precio</p>

                  <div className="space-y-5">
                    <div>
                      <p className="text-3xl font-medium">$80.000 c/u</p>

                      <p className="mt-5 text-gray-600 leading-relaxed">
                        Reserva: se abona por adelantado el 50 % del valor por
                        persona. El resto se paga antes de comenzar el Workshop.
                      </p>
                      <p className="mt-5 text-gray-600 leading-relaxed">
                        Reserva: se abona por adelantado el 50 % del valor por
                        persona. El resto se paga antes de comenzar el Workshop.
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

export default Workshop;
