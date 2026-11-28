import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Botao, Cartao, Icone, Selo } from "../ui";
import { diasAte, formatarData, formatarDataCurta, formatarWc } from "../../lib/formatar";
import type { Resgate } from "../../types/dominio";
import "./dominio.css";

/** Voucher ativo: QR code, código, prazo e cancelamento com confirmação. */
export function Voucher({ resgate: r, aoCancelar }: { resgate: Resgate; aoCancelar: (id: number) => Promise<void> }) {
  const [confirmando, setConfirmando] = useState(false);
  const [cancelando, setCancelando] = useState(false);
  const faltam = diasAte(r.expiraEm);

  async function cancelar() {
    setCancelando(true);
    try {
      await aoCancelar(r.id);
    } finally {
      setCancelando(false);
      setConfirmando(false);
    }
  }

  return (
    <Cartao como="article" className="voucher">
      <div className="voucher__qr">
        <QRCodeSVG value={r.codigoVoucher} size={132} level="M" role="img" aria-label={`QR code do voucher ${r.codigoVoucher}`} />
      </div>
      <div className="voucher__info">
        <div className="linha" style={{ gap: 8 }}>
          <Selo tom="sucesso">Ativo</Selo>
          <span className="texto-xs texto-suave">Resgatado em {formatarData(r.criadoEm)}</span>
        </div>
        <h2>{r.beneficioNome}</h2>
        <div className="pilha" style={{ gap: 2 }}>
          <span className="texto-xs texto-suave">Código</span>
          <span className="voucher__codigo">{r.codigoVoucher}</span>
        </div>
        <span className="voucher__prazo">
          <Icone nome="relogio" tamanho={16} />
          Expira em {formatarDataCurta(r.expiraEm)} · {faltam === 1 ? "falta 1 dia" : `faltam ${faltam} dias`}
        </span>
        {confirmando ? (
          <div className="aviso aviso--alerta" role="alertdialog" aria-label="Confirmar cancelamento">
            <div className="pilha pilha--sm">
              <span>Cancelar este voucher? {formatarWc(r.valorWc)} voltam para o seu saldo.</span>
              <div className="linha">
                <Botao variante="perigo" onClick={cancelar} disabled={cancelando}>{cancelando ? "Cancelando…" : "Sim, cancelar"}</Botao>
                <Botao variante="secundario" onClick={() => setConfirmando(false)} disabled={cancelando}>Manter voucher</Botao>
              </div>
            </div>
          </div>
        ) : (
          <div><Botao variante="perigo" onClick={() => setConfirmando(true)}>Cancelar e devolver {formatarWc(r.valorWc)}</Botao></div>
        )}
      </div>
    </Cartao>
  );
}
