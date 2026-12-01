"use client";

import { useState } from "react";
import Chips, { ToolCard } from "@/components/guides/Chips";
import { FLIGHT_WH_LIMIT, powerBankCharges, wattHours } from "@/lib/guideTools";

const mah = (value: number) => ({ value, label: `${value.toLocaleString("es-AR")} mAh` });
const BANKS = [5000, 10000, 20000, 27000, 30000].map(mah);
const PHONES = [3500, 4500, 5000, 6000].map(mah);
const decimal = (value: number) => value.toLocaleString("es-AR", { maximumFractionDigits: 1 });

export default function PowerBankCalculator() {
  const [bank, setBank] = useState(10000);
  const [phone, setPhone] = useState(5000);
  const { low, high } = powerBankCharges(bank, phone);
  const wh = wattHours(bank);

  return (
    <ToolCard
      title="Calculá las cargas reales y los Wh"
      result={<>
        <p className="text-3xl font-semibold text-[#f5f5f7]">{low === high ? decimal(low) : `${decimal(low)} a ${decimal(high)}`} cargas completas</p>
        <p>
          Son {decimal(wh)} Wh.{" "}
          {wh <= FLIGHT_WH_LIMIT
            ? `Entra en el límite de ${FLIGHT_WH_LIMIT} Wh para llevarlo en la cabina.`
            : `Supera los ${FLIGHT_WH_LIMIT} Wh: Aerolíneas Argentinas, LATAM y JetSMART no lo dejan subir.`}
        </p>
        <p className="text-sm text-[#a1a1a6]">Cuenta con 60 a 65 % de los mAh de la etiqueta, que es lo que Anker informa como capacidad útil. Con el celular en uso mientras carga, rinde menos.</p>
      </>}
    >
      <Chips legend="Capacidad del power bank" name="powerbank-capacidad" options={BANKS} value={bank} onChange={setBank} />
      <Chips legend="Batería de tu celular (figura en la ficha técnica)" name="powerbank-celular" options={PHONES} value={phone} onChange={setPhone} />
    </ToolCard>
  );
}
