    /*************************************************************************
    * * 🟦 CB360 ONLINE - API ENGINE
    * 🚀 Desenvolvido por: [Fábio Martins / Sistemas de Informação]
    * 📅 Ano: 2023 - 2026
    * * Descrição: Handler principal para geração de escalas de funcionários
    * com integração ExcelJS, Adobe PDF Services e Mailer.
    * *************************************************************************/
    import ExcelJS from "exceljs";
    import fetch from "node-fetch";
    import fs from "fs";
    import os from "os";
    import path from "path";
    import AdmZip from "adm-zip";
    import { requireOnline } from "./_cb360auth.js";
    import {ServicePrincipalCredentials, PDFServices, MimeType, CreatePDFJob, CreatePDFResult, SDKError, ServiceUsageError, ServiceApiError, ClientConfig, Region}
    from "@adobe/pdfservices-node-sdk";
    export const config = {
      api: {bodyParser: {sizeLimit: "10mb"}},
    };
    const CLIENT_ID = process.env.ADOBE_CLIENT_ID;
    const CLIENT_SECRET = process.env.ADOBE_CLIENT_SECRET;
    // Adobe na região EU (proteção de dados). Para voltar aos EUA: variável ADOBE_REGION=US na Vercel.
    const ADOBE_CLIENT_CONFIG = new ClientConfig({region: (process.env.ADOBE_REGION || "EU").toUpperCase() === "US" ? Region.US : Region.EU});
    const TEMPLATES = {
      monthly_scales: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/employees_template.xlsx",
      point_sheet: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/stitch_marker_template.xlsx",
      shift_allowance: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/entitlement_to_shift_allowance.xlsx",
      detailed_shift_allowance: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/detailed_entitlement_to_shift_allowance.xlsx",
      vacation_form: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/employee_vacations_mark_template.xlsx",
      vacation_map: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/vacation_map_template.xlsx",
      vacation_anomalies: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/vacation_anomalies_template.xlsx",
      vacation_priority: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/priority_vacation_template.xlsx",
      salary_map: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/salary_map_template.xlsx",
      eip_annual_map: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/eip_annual_map_template.xlsx",
      annual_individual: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/anual_individual_report_template.xlsx",
      annual_global: "https://raw.githubusercontent.com/1FAMM1/CB360-Online/main/templates/anual_global_report_template.xlsx",
    };
    // ─── Colour constants ────────────────────────────────────────────────────────
    const HOLIDAY_COLOR = "F7C6C7";
    const HOLIDAY_OPTIONAL_COLOR = "D6ECFF";
    const WEEKEND_COLOR = "F9E0B0";
    const DRIVER_BG = "FF69B4";
    const FE_BG = "00B0F0";
    // ─── Cell-style helpers ──────────────────────────────────────────────────────
    function breakStyle(cell) {
      cell.style = {...(cell.style || {})};
      if (cell.style.fill) cell.style.fill = {...cell.style.fill};
      if (cell.style.font) cell.style.font = {...cell.style.font};
      if (cell.style.alignment) cell.style.alignment = {...cell.style.alignment};
      if (cell.style.border) cell.style.border = {...cell.style.border};
    }
    function normalizeHex6(hex) {
      return String(hex || "FFFFFF").replace("#", "").toUpperCase().padStart(6, "0").slice(0, 6);
    }
    function setFill(cell, hex6) {
      breakStyle(cell);
      cell.fill = {type: "pattern", pattern: "solid", fgColor: {argb: "FF" + normalizeHex6(hex6)}};
    }
    function isDarkHex(hex6) {
      const h = normalizeHex6(hex6);
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 150;
    }
    function setFontKeepTemplate(cell, {bold = null, italic = false, bgHex = "FFFFFF", forceTextColor = null} = {}) {
      breakStyle(cell);
      const base = cell.font || {};
      const bg = normalizeHex6(bgHex);
      let colorArgb;
      if (bg === normalizeHex6(DRIVER_BG) || bg === normalizeHex6(FE_BG)) {
        colorArgb = "FF000000";
      } else if (forceTextColor) {
        colorArgb = forceTextColor.toUpperCase().startsWith("FF") ? forceTextColor : "FF" + forceTextColor;
      } else {
        colorArgb = isDarkHex(bg) ? "FFFFFFFF" : "FF000000";
      }
      cell.font = {...base, ...(bold === null ? {} : {bold: !!bold}), italic: !!italic, color: {argb: colorArgb},};
    }
    function setBorder(cell) {
      breakStyle(cell);
      const c = {argb: "FFD1D1D1"};
      cell.border = {top: {style: "thin", color: c}, left: {style: "thin", color: c}, bottom: {style: "thin", color: c}, right:  {style: "thin", color: c},};
    }
    // ─── Date / holiday helpers ──────────────────────────────────────────────────
    function atNoonLocal(y, mIndex, d) {
      return new Date(y, mIndex, d, 12, 0, 0, 0);
    }
    function addDays(baseDate, days) {
      const d = new Date(baseDate);
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() + days);
      return d;
    }
    // Feriado municipal da corporação: vem do frontend ("MM-DD" + nome). Sem ele, não há feriado municipal.
    function parseMunicipalHoliday(body = {}) {
      const [m, d] = String(body.municipalHoliday || "").split("-").map(Number);
      if (!m || !d) return null;
      return {month: m, day: d, name: body.municipalHolidayName || "Feriado Municipal"};
    }
    function getPortugalHolidays(y, municipal = null) {
      const fixed = [{month: 1, day: 1, name: "Ano Novo"}, {month: 4, day: 25, name: "Dia da Liberdade"}, {month: 5,  day: 1, name: "Dia do Trabalhador"},
                     {month: 6, day: 10, name: "Dia de Portugal"}, {month: 8, day: 15, name: "Assunção de Nossa Senhora"},
                     {month: 10, day: 5, name: "Implantação da República"}, {month: 11, day: 1, name: "Todos os Santos"}, {month: 12, day: 1, name: "Restauração da Independência"},
                     {month: 12, day: 8, name: "Imaculada Conceição"}, {month: 12, day: 25, name: "Natal"},];
      if (municipal) fixed.push(municipal);
      const a = y % 19;
      const b = Math.floor(y / 100);
      const c = y % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const emonth = Math.floor((h + l - 7 * m + 114) / 31);
      const eday   = ((h + l - 7 * m + 114) % 31) + 1;
      const easter = atNoonLocal(y, emonth - 1, eday);
      const mobile = [{date: addDays(easter, -47), name: "Carnaval", optional: true}, {date: addDays(easter, -2), name: "Sexta-feira Santa", optional: false},
                      { date: easter, name: "Páscoa", optional: false}, {date: addDays(easter, 60), name: "Corpo de Deus", optional: false},];
      const fixedDates = fixed.map((x) => ({date: atNoonLocal(y, x.month - 1, x.day), name: x.name, optional: false,}));
      return [...fixedDates, ...mobile];
    }
    function getHolidayMapForMonth(y, mo, municipal = null) {
      const map = new Map();
      getPortugalHolidays(y, municipal).forEach((h) => {
        const dt = h.date;
        if (dt.getFullYear() === y && dt.getMonth() === mo - 1) {
          map.set(dt.getDate(), {name: h.name, optional: !!h.optional});
        }
      });
      return map;
    }
    // ─── XML helpers (used by salary-map handlers) ───────────────────────────────
    function escapeXml(str) {
      if (!str || str === "-") return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;")
        .replace(/\n/g, "&#10;");
    }
    function makeCellXml(ref, styleIndex, value) {
  const escaped = escapeXml(value);
  return `<c r="${ref}" s="${styleIndex}" t="inlineStr"><is><t xml:space="preserve">${escaped}</t></is></c>`;
}

function makeRowXml(rowNum, emp) {
  const isFirst = rowNum === 10;
  const styles = isFirst
    ? { B: 10, C: 7, D: 7, E: 7, F: 7, G: 7, H: 7, I: 7, J: 11 }
    : { B: 12, C: 8, D: 8, E: 8, F: 8, G: 8, H: 8, I: 8, J: 13 };
  const cols = ["B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const values = {
    B: emp.name, C: emp.subShiftCurrent, D: emp.subShiftPrevious,
    E: emp.casualties, F: emp.vacations, G: emp.parental,
    H: emp.disgust, I: emp.justified, J: emp.unjustified,
  };
  const cells = cols.map((col) => makeCellXml(`${col}${rowNum}`, styles[col], values[col] || "-")).join("");
  return `<row r="${rowNum}" spans="2:9" ht="20" x14ac:dyDescent="0.25">${cells}</row>`;
}
    // ─── Adobe PDF conversion helper ─────────────────────────────────────────────
    async function workbookToPdfBuffer(workbook, prefix = "doc") {
      const tempDir = os.tmpdir();
      const inputFilePath = path.join(tempDir, `${prefix}_${Date.now()}.xlsx`);
      const outputFilePath = path.join(tempDir, `${prefix}_${Date.now()}_out.pdf`);
      const cleanup = () => {
        try {if (fs.existsSync(inputFilePath))  fs.unlinkSync(inputFilePath);} catch {}
        try {if (fs.existsSync(outputFilePath)) fs.unlinkSync(outputFilePath);} catch {}
      };
      try {
        await workbook.xlsx.writeFile(inputFilePath);
        const credentials = new ServicePrincipalCredentials({clientId: CLIENT_ID, clientSecret: CLIENT_SECRET});
        const pdfServices = new PDFServices({credentials, clientConfig: ADOBE_CLIENT_CONFIG});
        const inputAsset = await pdfServices.upload({readStream: fs.createReadStream(inputFilePath), mimeType: MimeType.XLSX});
        const job = new CreatePDFJob({inputAsset});
        const pollingURL = await pdfServices.submit({job});
        const pdfServicesResponse = await pdfServices.getJobResult({pollingURL, resultType: CreatePDFResult});
        const streamAsset = await pdfServices.getContent({asset: pdfServicesResponse.result.asset});
        const writeStream = fs.createWriteStream(outputFilePath);
        streamAsset.readStream.pipe(writeStream);
        await new Promise((resolve, reject) => {
          writeStream.on("finish", resolve);
          writeStream.on("error", reject);
        });
        const pdfBuffer = fs.readFileSync(outputFilePath);
        cleanup();
        return pdfBuffer;
      } catch (err) {
        cleanup();
        throw err;
      }
    }
    async function xlsxBufferToPdfBuffer(xlsxBuffer, prefix = "doc") {
      const tempDir = os.tmpdir();
      const inputFilePath = path.join(tempDir, `${prefix}_${Date.now()}.xlsx`);
      const outputFilePath = path.join(tempDir, `${prefix}_${Date.now()}_out.pdf`);
      const cleanup = () => {
        try {if (fs.existsSync(inputFilePath))  fs.unlinkSync(inputFilePath);} catch {}
        try {if (fs.existsSync(outputFilePath)) fs.unlinkSync(outputFilePath);} catch {}
      };
      try {
        fs.writeFileSync(inputFilePath, xlsxBuffer);
        const credentials = new ServicePrincipalCredentials({clientId: CLIENT_ID, clientSecret: CLIENT_SECRET});
        const pdfServices = new PDFServices({credentials, clientConfig: ADOBE_CLIENT_CONFIG});
        const inputAsset = await pdfServices.upload({readStream: fs.createReadStream(inputFilePath), mimeType: MimeType.XLSX});
        const job = new CreatePDFJob({inputAsset});
        const pollingURL = await pdfServices.submit({job});
        const pdfServicesResponse = await pdfServices.getJobResult({pollingURL, resultType: CreatePDFResult});
        const streamAsset = await pdfServices.getContent({asset: pdfServicesResponse.result.asset});
        const writeStream = fs.createWriteStream(outputFilePath);
        streamAsset.readStream.pipe(writeStream);
        await new Promise((resolve, reject) => {
          writeStream.on("finish", resolve);
          writeStream.on("error", reject);
        });
        const pdfBuffer = fs.readFileSync(outputFilePath);
        cleanup();
        return pdfBuffer;
      } catch (err) {
        cleanup();
        throw err;
      }
    }
    // ─── Shared month / weekday name tables ──────────────────────────────────────
    const MONTH_NAMES   = ["JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
    const WEEKDAY_NAMES = ["DOM","SEG","TER","QUA","QUI","SEX","SÁB"];
    // ─── Route handler ───────────────────────────────────────────────────────────
    export default async function handler(req, res) {
      res.setHeader("Access-Control-Allow-Origin",  "*");
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      if (req.method === "OPTIONS") return res.status(200).end();
      if (req.method !== "POST") return res.status(405).json({error: "Método não permitido"});
      /* só o CB360 Online (token com user_role): dados de RH e salariais */
      const claims = await requireOnline(req, res); if (!claims) return;
      /* ano / mês vão para nomes de ficheiro e cabeçalhos: só números válidos */
      const b = req.body || {};
      for (const k of ["year", "priorityYear"]) {
        if (b[k] !== undefined && !/^\d{4}$/.test(String(b[k]))) return res.status(400).json({error: "Ano inválido."});
        if (b[k] !== undefined) b[k] = parseInt(b[k], 10);
      }
      if (b.month !== undefined && b.month !== "all" && b.month !== "") {
        const m = parseInt(b.month, 10);
        if (!(m >= 1 && m <= 12)) return res.status(400).json({error: "Mês inválido."});
        b.month = m;
      }
      const VALID_MODES = ["monthly_scales", "point_sheet", "shift_allowance", "detailed_shift_allowance", "vacation_form", "vacation_map", "vacation_anomalies",
                           "vacation_priority", "salary_map", "salary_map_xlsx", "eip_annual_map", "annual_individual", "annual_global",];
      try {
        const { mode } = req.body;
        if (!mode || !VALID_MODES.includes(mode)) {
          return res.status(400).json({error: "Modo inválido."});
        }
        if (mode === "monthly_scales") return await (Array.isArray(req.body.groups) && req.body.groups.length ? handleMonthlyScalesDynamic(req, res) : handleMonthlyScales(req, res));
        if (mode === "point_sheet") return await handlePointSheet(req, res);
        if (mode === "shift_allowance") return await handleShiftAllowance(req, res);
        if (mode === "detailed_shift_allowance") return await handleDetailedShiftAllowance(req, res);
        if (mode === "vacation_form") return await handleVacation(req, res);
        if (mode === "vacation_map") return await handleVacationMap(req, res);
        if (mode === "vacation_anomalies") return await handleVacationAnomalies(req, res);
        if (mode === "vacation_priority") return await handleVacationPriority(req, res);
        if (mode === "salary_map") return await handleSalaryMap(req, res);
        if (mode === "salary_map_xlsx") return await handleSalaryMapXlsx(req, res);
        if (mode === "eip_annual_map") return await handleEIPAnnualMap(req, res);
        if (mode === "annual_individual") return await handleAnnualIndividual(req, res);
        if (mode === "annual_global") return await handleAnnualGlobal(req, res);
      } catch (error) {
        console.error("employees_convert_and_send:", error);
        if (error instanceof SDKError || error instanceof ServiceUsageError || error instanceof ServiceApiError) {
          return res.status(500).json({error: "Erro no serviço Adobe"});
        }
        return res.status(500).json({error: "Erro ao processar"});
      }
    }
    // ─── Handlers ────────────────────────────────────────────────────────────────
    async function handleMonthlyScales(req, res) {
      const { year, month, employees, workingHours, format = "xlsx" } = req.body;
      if (!year || !month || !employees || workingHours === undefined) {
        return res.status(400).json({ error: "Dados incompletos" });
      }
      if (format === "pdf" && (!CLIENT_ID || !CLIENT_SECRET)) {
        return res.status(500).json({error: "Chaves Adobe não configuradas"});
      }
      const templateResponse = await fetch(TEMPLATES.monthly_scales);
      if (!templateResponse.ok) throw new Error("Erro ao carregar template");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      if (workbook.worksheets.length === 0) throw new Error("Template sem worksheets");
      const worksheet = workbook.worksheets[0];
      function detectDayStartCol(ws) {
        const r = 11;
        for (let c = 1; c <= 150; c++) {
          const v = ws.getCell(r, c).value;
          if (v === 1 || v === "1") return c;
        }
        return 7;
      }
      const DAY_START_COL = detectDayStartCol(worksheet);
      worksheet.getCell("B7").value = `${MONTH_NAMES[month - 1]} ${year}`;
      worksheet.getCell("B65").value = `${workingHours} Horas`;
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidayMap  = getHolidayMapForMonth(year, month, parseMunicipalHoliday(req.body));
      for (let d = 1; d <= 31; d++) {
        const colIndex = DAY_START_COL + (d - 1);
        const cellWeek = worksheet.getCell(10, colIndex);
        const cellDay = worksheet.getCell(11, colIndex);
        breakStyle(cellWeek);
        breakStyle(cellDay);
        if (d <= daysInMonth) {
          const date = new Date(year, month - 1, d, 12, 0, 0);
          const weekdayIndex = date.getDay();
          cellWeek.value = WEEKDAY_NAMES[weekdayIndex];
          cellDay.value = d;
          const holiday = holidayMap.get(d);
          let headerBg  = null;
          if (holiday) headerBg = holiday.optional ? HOLIDAY_OPTIONAL_COLOR : HOLIDAY_COLOR;
          else if (weekdayIndex === 0 || weekdayIndex === 6) headerBg = WEEKEND_COLOR;
          if (headerBg) {
            setFill(cellWeek, headerBg);
            setFill(cellDay, headerBg);
            setFontKeepTemplate(cellWeek, {bold: true, italic: false, bgHex: headerBg});
            setFontKeepTemplate(cellDay, {bold: true, italic: false, bgHex: headerBg});
          } else {
            setFontKeepTemplate(cellWeek, {bold: true, italic: false, bgHex: "FFFFFF"});
            setFontKeepTemplate(cellDay, {bold: true, italic: false, bgHex: "FFFFFF"});
          }
          setBorder(cellWeek);
          setBorder(cellDay);
        } else {
          cellWeek.value = "";
          cellDay.value  = "";
          setFontKeepTemplate(cellWeek, {bold: true, italic: false, bgHex: "FFFFFF"});
          setFontKeepTemplate(cellDay, {bold: true, italic: false, bgHex: "FFFFFF"});
          setBorder(cellWeek);
          setBorder(cellDay);
        }
      }
      for (let d = 1; d <= 31; d++) {
        worksheet.getColumn(DAY_START_COL + (d - 1)).hidden = d > daysInMonth;
      }
      const GROUP_RANGES = {INEM: {start: 13, end: 32}, TDNU: {start: 34, end: 39}, OPC:  {start: 41, end: 45}, EP1: {start: 47, end: 51}, EP2: {start: 53, end: 57},};
      function normalizeTeam(t) {
        return String(t || "").trim().toUpperCase().replace(/\s+/g, "").replace(/[-_]/g, "");
      }
      function getGroupKey(teamRaw) {
        const t = normalizeTeam(teamRaw);
        if (t.startsWith("EQ")) return "INEM";
        if (t.startsWith("TDNU")) return "TDNU";
        if (t.startsWith("OPC")) return "OPC";
        if (t.startsWith("EP1") || t.startsWith("EP01") || t.startsWith("EIP1") || t.startsWith("EIP01")) return "EP1";
        if (t.startsWith("EP2") || t.startsWith("EP02") || t.startsWith("EIP2") || t.startsWith("EIP02")) return "EP2";
        return null;
      }
      function isValidEmployee(emp) {
        const n = String(emp?.n_int ?? "").trim();
        const team = String(emp?.team ?? "").trim();
        return /^\d+$/.test(n) && team.length > 0;
      }
      const byGroup = {INEM: [], TDNU: [], OPC: [], EP1: [], EP2: []};
      (employees || []).filter(isValidEmployee).forEach((emp) => {
        const key = getGroupKey(emp.team);
        if (key) byGroup[key].push(emp);
      });
      function fillEmployeeAtRow(emp, excelRow) {
        worksheet.getRow(excelRow).hidden = false;
        const infoCols = [2, 3, 4, 5, 38];
        infoCols.forEach((col) => {
          const cell = worksheet.getCell(excelRow, col);
          breakStyle(cell);
          cell.value = col === 2 ? emp.n_int : col === 3 ? emp.abv_name : col === 4 ? emp.function : col === 5 ? emp.team : emp.total;
          setFill(cell, "FFFFFF");
          setFontKeepTemplate(cell, {bold: null, italic: false, bgHex: "FFFFFF"});
          setBorder(cell);
        });
        for (let d = 0; d < daysInMonth; d++) {
          const colIndex = DAY_START_COL + d;
          const cell = worksheet.getCell(excelRow, colIndex);
          breakStyle(cell);
          const shift = (emp.shifts?.[d] || "").toString();
          cell.value = shift;
          cell.alignment = {horizontal: "center", vertical: "middle"};
          const bg = normalizeHex6(emp.cellColors?.[d] || "FFFFFF");
          setFill(cell, bg);
          setBorder(cell);
          setFontKeepTemplate(cell, {bold: true, italic: false, bgHex: bg});
        }
        infoCols.forEach((col) => setFill(worksheet.getCell(excelRow, col), "FFFFFF"));
      }
      function clearAndHideRow(excelRow) {
        const row = worksheet.getRow(excelRow);
        for (let col = 2; col <= 38; col++) {
          const cell = row.getCell(col);
          breakStyle(cell);
          cell.value = "";
          setFill(cell, "FFFFFF");
          setFontKeepTemplate(cell, {bold: null, italic: false, bgHex: "FFFFFF"});
          setBorder(cell);
        }
        row.hidden = true;
      }
      ["INEM", "TDNU", "OPC", "EP1", "EP2"].forEach((key) => {
        const range = GROUP_RANGES[key];
        const list = byGroup[key] || [];
        const capacity = range.end - range.start + 1;
        const n = Math.min(list.length, capacity);
        for (let i = 0; i < n; i++) fillEmployeeAtRow(list[i], range.start + i);
        for (let i = n; i < capacity; i++) clearAndHideRow(range.start + i);
      });
      worksheet.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                             margins: {left: 0.25, right: 0.25, top: 0.75, bottom: 0.25, header: 0, footer: 0},};
      if (format !== "pdf") {
        const buffer = await workbook.xlsx.writeBuffer();
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", `attachment; filename="Escala_Profissionais_${MONTH_NAMES[month - 1]}_${year}.xlsx"`);
        return res.status(200).send(Buffer.from(buffer));
      }
      const pdfBuffer = await workbookToPdfBuffer(workbook, `Escala_${month}_${year}`);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="Escala_Profissionais_${MONTH_NAMES[month - 1]}_${year}.pdf"`);
      return res.status(200).send(pdfBuffer);
    }
    /* ─── ESCALA MENSAL GERADA PELA CONFIGURAÇÃO DA CORPORAÇÃO ─────────────────────
       Mesmo aspeto do modelo (employees_template.xlsx), mas as secções vêm dos grupos configurados (Configuração de Turnos),
       com as linhas que cada grupo tiver, e a legenda vem das marcações e turnos "Mostrar na legenda" da corporação.
       Logótipo da corporação: corpLogoData (o browser envia-o em base64); o do CB360 vem do modelo. */
    async function handleMonthlyScalesDynamic(req, res) {
      const {year, month, employees, workingHours, format = "xlsx", groups = [], legend = {}, corpLogoData = ""} = req.body;
      if (!year || !month || !Array.isArray(employees) || workingHours === undefined) return res.status(400).json({error: "Dados incompletos"});
      if (format === "pdf" && (!CLIENT_ID || !CLIENT_SECRET)) return res.status(500).json({error: "Chaves Adobe não configuradas"});
      /* textos da corporação (Configuração de Turnos → Textos da Escala, SQL 137); vazio = texto de sempre */
      const tx = req.body.texts || {};
      const txt = (v, def, max) => { const s = String(v ?? "").trim(); return s ? s.slice(0, max) : def; };
      const TXT = {title: txt(tx.title, "ESCALA DE PROFISSIONAIS", 80),
                   legal: txt(tx.legal_text, "Instrumento de regulamentação aplicável à Lei Geral do Trabalho; Horário em Regime Regular.", 300),
                   hours: txt(tx.hours_text, "Carga Mensal, pelo decreto lei (Lei n.º 7/2009) do CT", 120),
                   signer: txt(tx.signer, "O Comandante", 60)};
      const FONT = "Aptos Narrow";
      const GREY = "D9D9D9", GREY_HEAD = "E7E6E6";
      /* linhas iguais às do modelo antigo (employees_template.xlsx): as 4 margens de cada célula a fino,
         interiores cinzento claro (BFBFBF) e contornos / margem de cima cinzento médio (A6A6A6) */
      const LINE_OUT = "A6A6A6", LINE_IN = "BFBFBF";
      const FIRST_DAY = 7, LAST_COL = 38;   /* G..AK = dias 1..31; AL = total */
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidayMap = getHolidayMapForMonth(year, month, parseMunicipalHoliday(req.body));
      const wb = new ExcelJS.Workbook();
      const ws = wb.addWorksheet("Escala", {views: [{showGridLines: false}]});
      /* larguras do modelo antigo: dias com 4,29 (com 3,57 a tabela ficava mais estreita e o PDF ampliava-a, com linhas e letras mais grossas) */
      const widths = {1: 2.86, 2: 7.86, 3: 21.43, 4: 8.57, 38: 9.14, 39: 2.86};
      for (let c = 1; c <= 39; c++) ws.getColumn(c).width = widths[c] || 4.29;
      for (let d = 1; d <= 31; d++) ws.getColumn(FIRST_DAY + d - 1).hidden = d > daysInMonth;
      const thin = {style: "thin", color: {argb: "FF" + LINE_OUT}};
      const thinIn = {style: "thin", color: {argb: "FF" + LINE_IN}};
      const box = {top: thin, left: thinIn, right: thinIn, bottom: thinIn};
      const hex = h => normalizeHex6(h || "FFFFFF");
      const style = (cell, {v, bold = false, size = 10, fill = null, color = null, h = "center", wrap = false, border = true, shrink = false} = {}) => {
        if (v !== undefined) cell.value = v;
        cell.font = {name: FONT, size, bold, color: {argb: "FF" + (color ? hex(color) : (fill && isDarkHex(fill) ? "FFFFFF" : "000000"))}};
        cell.alignment = {horizontal: h, vertical: "middle", wrapText: wrap, shrinkToFit: shrink && !wrap};
        if (fill) cell.fill = {type: "pattern", pattern: "solid", fgColor: {argb: "FF" + hex(fill)}};
        if (border) cell.border = box;
      };
      const full = {top: thin, left: thin, bottom: thin, right: thin};
      const merged = [];
      const merge = (r1, c1, r2, c2, boxed = true) => { if (r1 !== r2 || c1 !== c2) { ws.mergeCells(r1, c1, r2, c2); if (boxed) merged.push([r1, c1, r2, c2]); } };
      /* células unidas: contorno completo em todas as células do bloco (o PDF desenha o contorno a partir delas) */
      const boxMerged = () => merged.forEach(([r1, c1, r2, c2]) => { for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) ws.getCell(r, c).border = full; });
      const borderRange = (r1, c1, r2, c2) => {
        for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) {
          ws.getCell(r, c).border = {top: thin, left: c === c1 ? thin : thinIn, right: c === c2 ? thin : thinIn, bottom: r === r2 ? thin : thinIn};
        }
      };
      /* cabeçalho */
      [1, 2, 6].forEach(r => { ws.getRow(r).height = 3.75; });
      ws.getRow(4).height = 11.25; ws.getRow(5).height = 11.25; ws.getRow(7).height = 7.5; ws.getRow(8).height = 7.5; ws.getRow(9).height = 15;
      merge(4, 2, 5, LAST_COL, false); style(ws.getCell(4, 2), {v: TXT.title, size: 20, border: false});
      merge(7, 2, 8, LAST_COL, false); style(ws.getCell(7, 2), {v: `${MONTH_NAMES[month - 1]} ${year}`, size: 15, border: false});
      /* logótipos: corporação (esquerda) e CB360 (direita, do modelo) */
      try {
        const lm = String(corpLogoData || "").match(/^data:image\/(png|jpe?g);base64,(.+)$/i);
        if (lm) ws.addImage(wb.addImage({buffer: Buffer.from(lm[2], "base64"), extension: /png/i.test(lm[1]) ? "png" : "jpeg"}), {tl: {col: 1.2, row: 1}, ext: {width: 78, height: 78}});
      } catch (e) { console.warn("Logótipo da corporação:", e.message); }
      try {
        const t = await fetch(TEMPLATES.monthly_scales);
        if (t.ok) {
          const tw = new ExcelJS.Workbook();
          await tw.xlsx.load(await t.arrayBuffer());
          const img = tw.worksheets[0].getImages().find(i => i.range.tl.nativeCol >= 30);
          const media = img && tw.model.media.find(m => m.index === img.imageId) || (img && tw.getImage(img.imageId));
          if (media && media.buffer) ws.addImage(wb.addImage({buffer: media.buffer, extension: media.extension || "png"}), {tl: {col: 36.2, row: 1}, ext: {width: 78, height: 78}});
        }
      } catch (e) { console.warn("Logótipo CB360:", e.message); }
      /* cabeçalho da tabela */
      merge(10, 2, 11, 2); style(ws.getCell(10, 2), {v: "Nº Interno", bold: true, fill: GREY_HEAD, wrap: true});
      merge(10, 3, 11, 3); style(ws.getCell(10, 3), {v: "Nome", bold: true, fill: GREY_HEAD});
      merge(10, 4, 11, 4); style(ws.getCell(10, 4), {v: "Função", bold: true, fill: GREY_HEAD});
      merge(10, 5, 11, 6); style(ws.getCell(10, 5), {v: "Eq.", bold: true, fill: GREY_HEAD});
      merge(10, LAST_COL, 11, LAST_COL); style(ws.getCell(10, LAST_COL), {v: "Total Mensal", bold: true, fill: GREY_HEAD, wrap: true});
      borderRange(10, 2, 11, 6); borderRange(10, LAST_COL, 11, LAST_COL);
      for (let d = 1; d <= 31; d++) {
        const c = FIRST_DAY + d - 1;
        let bg = GREY_HEAD, wd = "", dn = "";
        if (d <= daysInMonth) {
          const w = new Date(year, month - 1, d, 12).getDay(), hol = holidayMap.get(d);
          wd = WEEKDAY_NAMES[w]; dn = d;
          bg = hol ? (hol.optional ? HOLIDAY_OPTIONAL_COLOR : HOLIDAY_COLOR) : (w === 0 || w === 6 ? WEEKEND_COLOR : GREY_HEAD);
        }
        style(ws.getCell(10, c), {v: wd, bold: true, size: 9, fill: bg, color: "000000"});
        style(ws.getCell(11, c), {v: dn, bold: true, fill: bg, color: "000000"});
      }
      /* secções: um grupo configurado = uma secção, com as suas linhas; sem grupo -> OUTROS */
      const order = groups.map(g => String(g.code));
      const sections = groups.map(g => ({title: String(g.title || g.code).toUpperCase(), list: employees.filter(e => String(e.group || "") === String(g.code))}));
      const others = employees.filter(e => !order.includes(String(e.group || "")));
      if (others.length) sections.push({title: "OUTROS", list: others});
      let r = 12;
      sections.forEach(sec => {
        if (!sec.list.length) return;
        merge(r, 2, r, LAST_COL); style(ws.getCell(r, 2), {v: sec.title, bold: true, fill: GREY});
        borderRange(r, 2, r, LAST_COL);
        r++;
        sec.list.forEach(emp => {
          /* nº interno sempre com 3 algarismos (12 → 012, 4 → 004), como texto para o Excel não tirar os zeros */
          style(ws.getCell(r, 2), {v: /^\d+$/.test(String(emp.n_int || "").trim()) ? String(parseInt(emp.n_int, 10)).padStart(3, "0") : (emp.n_int || "")});
          style(ws.getCell(r, 3), {v: emp.abv_name || ""});
          style(ws.getCell(r, 4), {v: emp.function || ""});
          merge(r, 5, r, 6); style(ws.getCell(r, 5), {v: emp.team || ""}); ws.getCell(r, 6).border = box;
          for (let d = 0; d < 31; d++) {
            const cell = ws.getCell(r, FIRST_DAY + d);
            if (d >= daysInMonth) { style(cell, {v: ""}); continue; }
            const shift = String(emp.shifts?.[d] || "");
            const bg = hex(emp.cellColors?.[d] || "FFFFFF");
            const fg = shift && emp.cellTextColors?.[d] ? hex(emp.cellTextColors[d]) : null;
            style(cell, {v: shift, bold: true, fill: bg === "FFFFFF" ? null : bg, color: fg});
          }
          style(ws.getCell(r, LAST_COL), {v: emp.total ?? ""});
          r++;
        });
      });
      borderRange(10, 2, r - 1, LAST_COL);   /* tabela inteira: grelha de 1 px com contorno */
      /* rodapé: texto legal e carga mensal (esquerda), legenda (meio), assinatura (direita) */
      ws.getRow(r).height = 3.75; r++;
      const items = [...(legend.markings || []), ...(legend.shifts || [])].filter(i => i && (i.code || i.label));
      const PER_ROW = 4, nRows = Math.max(4, Math.ceil(items.length / PER_ROW));
      const top = r, rowsUsed = [];
      for (let i = 0; i < nRows; i++) { rowsUsed.push(r); ws.getRow(r).height = 15; if (i < nRows - 1) ws.getRow(r + 1).height = 3.75; r += 2; }
      const last = rowsUsed[rowsUsed.length - 1];
      items.forEach((it, i) => {
        const row = rowsUsed[Math.floor(i / PER_ROW)], c = 7 + (i % PER_ROW) * 6;
        style(ws.getCell(row, c), {v: it.showCode === false ? "" : (it.code || ""), bold: true, fill: it.bg || "FFFFFF", color: it.color || null});
        merge(row, c + 1, row, c + 4); style(ws.getCell(row, c + 1), {v: String(it.label || "").toUpperCase(), bold: true, size: 9, shrink: true});
        borderRange(row, c, row, c + 4);
      });
      /* bloco da esquerda contínuo, como no modelo antigo: os três quadros encostados (ocupam também as linhas de intervalo) */
      merge(rowsUsed[0], 2, rowsUsed[1], 5);
      style(ws.getCell(rowsUsed[0], 2), {v: TXT.legal, fill: GREY_HEAD, h: "left", wrap: true});
      merge(rowsUsed[1] + 1, 2, rowsUsed[2], 5); style(ws.getCell(rowsUsed[1] + 1, 2), {v: TXT.hours, bold: true, fill: "E2EFDA", shrink: true});
      merge(rowsUsed[2] + 1, 2, rowsUsed[3], 5); style(ws.getCell(rowsUsed[2] + 1, 2), {v: `${workingHours} Horas`, bold: true, size: 11, fill: "FCE4D6"});
      merge(top, 31, top, LAST_COL, false); style(ws.getCell(top, 31), {v: TXT.signer, size: 11});
      merge(top + 1, 31, last, LAST_COL, false);
      const boxComandante = () => {   /* só o contorno: sem linha entre "O Comandante" e o espaço da assinatura (células fundidas partilham o estilo da 1.ª) */
        ws.getCell(top, 31).border = {left: thin, right: thin, top: thin};
        ws.getCell(top + 1, 31).border = {left: thin, right: thin, bottom: thin};
      };
      ws.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                      margins: {left: 0.25, right: 0.25, top: 0.5, bottom: 0.25, header: 0, footer: 0}, printArea: `A1:AM${last + 1}`,
                      printTitlesRow: "10:11"};   /* com mais do que uma página, o cabeçalho com os dias repete-se */
      boxMerged();
      boxComandante();
      if (format !== "pdf") {
        const buffer = await wb.xlsx.writeBuffer();
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", `attachment; filename="Escala_Profissionais_${MONTH_NAMES[month - 1]}_${year}.xlsx"`);
        return res.status(200).send(Buffer.from(buffer));
      }
      const pdfBuffer = await workbookToPdfBuffer(wb, `Escala_${month}_${year}`);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="Escala_Profissionais_${MONTH_NAMES[month - 1]}_${year}.pdf"`);
      return res.status(200).send(pdfBuffer);
    }
    async function handlePointSheet(req, res) {
      const { year, month, employee, workingHours } = req.body;
      if (!year || !month || !employee || workingHours === undefined) {
        return res.status(400).json({ error: "Dados incompletos" });
      }
      const templateResponse = await fetch(TEMPLATES.point_sheet);
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const worksheet = workbook.worksheets[0];
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getHolidayMapForMonth(year, month, parseMunicipalHoliday(req.body));
      worksheet.getCell("D8").value  = employee.abv_name || "";
      worksheet.getCell("J8").value  = employee.function  || "";
      worksheet.getCell("L46").value = workingHours;
      worksheet.getCell("L44").value = employee.total || 0;
      for (let d = 1; d <= 31; d++) {
        const row = 11 + d;
        const cellDay = worksheet.getCell(row, 2);
        const cellWeek = worksheet.getCell(row, 3);
        const cellShift = worksheet.getCell(row, 4);
        breakStyle(cellDay);
        breakStyle(cellWeek);
        breakStyle(cellShift);
        if (d <= daysInMonth) {
          const date = new Date(year, month - 1, d, 12, 0, 0);
          const wDay = date.getDay();
          const isWeekend = wDay === 0 || wDay === 6;
          const holiday = holidays.get(d);
          cellDay.value = d;
          cellWeek.value = WEEKDAY_NAMES[wDay];
          cellShift.value = employee.shifts?.[d - 1] || "";
          let dateBg = null;
          if (holiday) dateBg = holiday.optional ? HOLIDAY_OPTIONAL_COLOR : HOLIDAY_COLOR;
          else if (isWeekend) dateBg = WEEKEND_COLOR;
          if (dateBg) {
            setFill(cellDay, dateBg);
            setFill(cellWeek, dateBg);
            setFontKeepTemplate(cellDay, {bold: true, italic: false, bgHex: dateBg});
            setFontKeepTemplate(cellWeek, {bold: true, italic: false, bgHex: dateBg});
          }
          const bgHex = normalizeHex6(employee.cellColors?.[d - 1] || "FFFFFF");
          setFill(cellShift, bgHex);
          setFontKeepTemplate(cellShift, {bold: true, italic: false, bgHex: bgHex});
          [cellDay, cellWeek, cellShift].forEach((c) => {
            c.alignment = {horizontal: "center", vertical: "middle"};
          });
        } else {
          worksheet.getRow(row).hidden = true;
        }
      }
      const pdfBuffer = await workbookToPdfBuffer(workbook, "point_sheet");
      res.setHeader("Content-Type", "application/pdf");
      return res.status(200).send(pdfBuffer);
    }
    async function handleShiftAllowance(req, res) {
      const {year, employees} = req.body;
      if (!year || !Array.isArray(employees)) {
        return res.status(400).json({error: "Dados incompletos"});
      }
      if (!CLIENT_ID || !CLIENT_SECRET) {
        return res.status(500).json({error: "Chaves Adobe não configuradas"});
      }
      const templateRes = await fetch(TEMPLATES.shift_allowance);
      if (!templateRes.ok) throw new Error("Erro ao carregar template");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateRes.arrayBuffer());
      const ws = workbook.worksheets[0];
      ws.getCell("B6").value = `ELEGIBILIDADE PARA SUBSÍDIO DE TURNO - ${year}`;
      const COLS      = ["D","E","F","G","H","I","J","K","L","M","N","O"];
      const ROW_START = 10;
      const ROW_MAX   = 49;
      employees.forEach((emp, i) => {
        const r = ROW_START + i;
        if (r > ROW_MAX) return;
        ws.getCell(`B${r}`).value = emp.name;
        COLS.forEach((col, idx) => {ws.getCell(`${col}${r}`).value = emp.months[idx] || ""; });
      });
      for (let r = ROW_START + employees.length; r <= ROW_MAX; r++) ws.getRow(r).hidden = true;
      ws.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                      margins: {left: 0.25, right: 0.25, top: 0.75, bottom: 0.25, header: 0, footer: 0},};
      const pdfBuffer = await workbookToPdfBuffer(ws._workbook ?? workbook, "shift_allowance");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Elegibilidade_Subsidio_Turno_${year}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    async function handleDetailedShiftAllowance(req, res) {
      const { year, month, records } = req.body;
      if (!year || !Array.isArray(records)) {
        return res.status(400).json({error: "Dados incompletos"});
      }
      if (!CLIENT_ID || !CLIENT_SECRET) {
        return res.status(500).json({error: "Chaves Adobe não configuradas"});
      }
      const MONTH_NAMES_FULL = ["","JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
      const monthNum = parseInt(month, 10);
      const monthLabel = (!month || month === "all" || isNaN(monthNum)) ? "Todos os Meses" : MONTH_NAMES_FULL[monthNum];
      const templateRes = await fetch(TEMPLATES.detailed_shift_allowance);
      if (!templateRes.ok) throw new Error("Erro ao carregar template");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateRes.arrayBuffer());
      const ws = workbook.worksheets[0];
      ws.getCell("B6").value = `Análise Detalhada de Atribuição de Subsídio de Turno - ${monthLabel} ${year}`;
      const ROW_START = 10;
      const ROW_MAX = 49;
      records.forEach((rec, i) => {
        const r = ROW_START + i;
        if (r > ROW_MAX) return;
        const recMonth = parseInt(rec.month, 10);
        ws.getCell(`B${r}`).value = rec.abv_name;
        ws.getCell(`D${r}`).value = `${String(rec.day).padStart(2, "0")} ${MONTH_NAMES_FULL[recMonth]} ${year}`;
        ws.getCell(`E${r}`).value = rec.exit_hour || "--:--";
        ws.getCell(`F${r}`).value = "ELEGÍVEL";
      });
      for (let r = ROW_START + records.length; r <= ROW_MAX; r++) ws.getRow(r).hidden = true;
      ws.pageSetup = {orientation: "portrait", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                      margins: {left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0, footer: 0},};
      const pdfBuffer = await workbookToPdfBuffer(workbook, "shift_detail");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Detalhe_Elegibilidade_${year}_${month || "todos"}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    async function handleVacation(req, res) {
      const { employeeName, nInt, periods } = req.body;
      if (!employeeName || !nInt || !periods) {
        return res.status(400).json({error: "Dados incompletos para férias"});
      }
      const templateResponse = await fetch(TEMPLATES.vacation_form);
      if (!templateResponse.ok) throw new Error("Erro ao carregar template de férias");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const worksheet = workbook.worksheets[0];
      function padNumber(num, length) {return String(num).padStart(length, "0");}
      worksheet.getCell("F7").value = String(employeeName);
      worksheet.getCell("Q7").value = padNumber(nInt, 3);
      applyCorpLogo(workbook, worksheet, req.body.corpLogoData, {height: 75});
      /* modelo com 6 períodos (linhas 11, 13, 15, 17, 19, 21) e "Total dias" em Q23 */
      periods.forEach((p, i) => {
        if (i > 5) return;
        const row = 11 + (i * 2);
        if (p.start && typeof p.start === "object") {
          worksheet.getCell(`C${row}`).value = padNumber(p.start.day, 2);
          worksheet.getCell(`E${row}`).value = padNumber(p.start.month, 2);
          worksheet.getCell(`G${row}`).value = p.start.year;
        }
        if (p.end && typeof p.end === "object") {
          worksheet.getCell(`I${row}`).value = padNumber(p.end.day, 2);
          worksheet.getCell(`K${row}`).value = padNumber(p.end.month, 2);
          worksheet.getCell(`M${row}`).value = p.end.year;
        }
        worksheet.getCell(`Q${row}`).value = Number(p.days) || 0;
      });
      const total = periods.slice(0, 6).reduce((sum, p) => sum + (Number(p.days) || 0), 0);
      worksheet.getCell("Q23").value = total;
      /* períodos não preenchidos ficam ocultos (a linha e o espaço por baixo); a secção do pedido de alteração fica completa */
      for (let i = Math.min(periods.length, 6); i < 6; i++) {
        worksheet.getRow(11 + i * 2).hidden = true;
        worksheet.getRow(12 + i * 2).hidden = true;
      }
      worksheet.pageSetup = {orientation: "portrait", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 1};
      const pdfBuffer = await workbookToPdfBuffer(workbook, "vac");
      res.setHeader("Content-Type", "application/pdf");
      return res.status(200).send(pdfBuffer);
    }
    /* ─── CABEÇALHO DA CORPORAÇÃO NOS MODELOS ──────────────────────────────────────
       Os modelos trazem o logótipo, o nome, a morada e o NIF de Faro; aqui passam a ser os da corporação que emite.
       corpLogoData: logótipo em base64 (o browser envia-o); corpDoc: {association, address, cp, locality, nif}.
       Sem dados (pedido antigo), o modelo fica como está. */
    function imageSize(buf) {
      if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return {w: buf.readUInt32BE(16), h: buf.readUInt32BE(20)};   /* PNG */
      for (let i = 2; i + 9 < buf.length;) {                                                                                       /* JPEG: procura o SOF */
        if (buf[i] !== 0xFF) { i++; continue; }
        const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
        if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return {w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5)};
        i += 2 + len;
      }
      return {w: 1, h: 1};
    }
    function applyCorpLogo(workbook, ws, corpLogoData, {maxCol = 4, height = 80, tl} = {}) {
      const lm = String(corpLogoData || "").match(/^data:image\/(png|jpe?g);base64,(.+)$/i);
      if (!lm) return;
      const old = ws.getImages().find(i => i.range.tl.nativeCol < maxCol);
      const at = tl || (old ? {col: old.range.tl.nativeCol + (old.range.tl.nativeColOff || 0) / 9525 / 64, row: old.range.tl.nativeRow + (old.range.tl.nativeRowOff || 0) / 9525 / 20} : {col: 1, row: 1});
      if (old) ws._media = ws._media.filter(m => !(m.type === "image" && m.imageId === old.imageId));   /* tira o logótipo de Faro */
      const buffer = Buffer.from(lm[2], "base64"), sz = imageSize(buffer);
      const id = workbook.addImage({buffer, extension: /png/i.test(lm[1]) ? "png" : "jpeg"});
      ws.addImage(id, {tl: at, ext: {width: Math.round(height * sz.w / Math.max(sz.h, 1)), height}, editAs: "oneCell"});
    }
    function applyCorpHeader(ws, corpDoc, {nameCell, addrCell, nifCell}) {
      if (!corpDoc || !corpDoc.association) return;
      const nameFont = {...(ws.getCell(nameCell).font || {}), bold: true};
      const m = String(corpDoc.association).trim().match(/^(.*\S)\s+[-–]\s+(.+)$/);   /* "… de Faro - Cruz Lusa": a designação a vermelho, como no modelo */
      ws.getCell(nameCell).value = m ? {richText: [{text: m[1] + " ", font: nameFont}, {text: `"${m[2]}"`, font: {...nameFont, color: {argb: "FFFF0000"}}}]}
                                     : String(corpDoc.association).trim();
      ws.getCell(addrCell).value = [corpDoc.address, corpDoc.cp, corpDoc.locality].map(x => String(x || "").trim()).filter(Boolean).join(" | ");
      const nif = String(corpDoc.nif || "").replace(/\D/g, "");
      ws.getCell(nifCell).value = nif ? `Nif: ${nif.length === 9 ? nif.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3") : nif}` : null;
    }
    async function handleVacationMap(req, res) {
      const { year, employees } = req.body;
      const templateResponse = await fetch(TEMPLATES.vacation_map);
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const worksheet = workbook.worksheets[0];
      worksheet.getCell("B6").value = `MAPA DE FÉRIAS - ${year}`;
      applyCorpHeader(worksheet, req.body.corpDoc, {nameCell: "C2", addrCell: "C3", nifCell: "C4"});
      applyCorpLogo(workbook, worksheet, req.body.corpLogoData, {height: 80});
      const ROW_START = 10;
      const ROW_END = 49;
      employees.forEach((emp, index) => {
        const row = ROW_START + index;
        if (row > ROW_END) return;
        worksheet.getCell(row, 2).value = emp.name;
        worksheet.getCell(row, 15).value = emp.totalDays;
        const periods = emp.periods.map((p) => {
          const sP = p.s.split("-");
          const eP = p.e.split("-");
          return {sD: parseInt(sP[2]), sM: parseInt(sP[1]), eD: parseInt(eP[2]), eM: parseInt(eP[1])};
        });
        const processedMonths = new Set();
        for (let m = 1; m <= 12; m++) {
          if (processedMonths.has(m)) continue;
          const startPeriods = periods.filter((p) => p.sM === m);
          if (startPeriods.length === 0) continue;
          let maxEM = Math.max(...startPeriods.map((p) => p.eM));
          let allInBlock = periods.filter((p) => p.sM >= m && p.sM <= maxEM);
          maxEM = Math.max(maxEM, ...allInBlock.map((p) => p.eM));
          allInBlock = periods.filter((p) => p.sM >= m && p.sM <= maxEM);
          const span = (maxEM - m) + 1;
          const sCol = 2 + m;
          const txt  = allInBlock
          .sort((a, b) => (a.sM * 100 + a.sD) - (b.sM * 100 + b.sD))
          .map((x) => {
            const dS = x.sD.toString().padStart(2, "0");
            const dE = x.eD.toString().padStart(2, "0");
            return (x.sM === x.eM && x.sD === x.eD) ? dS : `${dS} a ${dE}`;
          })
          .join(" e ");
          if (span > 1) {
            try {worksheet.mergeCells(row, sCol, row, sCol + (span - 1));} catch {}
          }
          const cell = worksheet.getCell(row, sCol);
          cell.value = txt;
          cell.alignment = {horizontal: "center", vertical: "middle", wrapText: true};
          for (let i = 0; i < span; i++) processedMonths.add(m + i);
        }
      });
      for (let i = ROW_START; i <= ROW_END; i++) {
        if (!worksheet.getCell(i, 2).value) worksheet.getRow(i).hidden = true;
      }
      worksheet.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                             margins: {left: 0.25, right: 0.25, top: 0.75, bottom: 0.25, header: 0, footer: 0},};
      const pdfBuffer = await workbookToPdfBuffer(workbook, "mapa");
      res.setHeader("Content-Type", "application/pdf");
      return res.status(200).send(pdfBuffer);
    }
    async function handleVacationAnomalies(req, res) {
      const { year, rows } = req.body;
      if (!year || !Array.isArray(rows)) {
        return res.status(400).json({error: "Dados incompletos: year e rows obrigatórios"});
      }
      if (!CLIENT_ID || !CLIENT_SECRET) {
        return res.status(500).json({error: "Chaves Adobe não configuradas"});
      }
      const templateRes = await fetch(TEMPLATES.vacation_anomalies);
      if (!templateRes.ok) throw new Error("Erro ao carregar template");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateRes.arrayBuffer());
      const ws = workbook.worksheets[0];
      ws.getCell("B6").value = `ANÁLISE DE ANOMALIAS DE MARCAÇÃO DE FÉRIAS - ${year}`;
      const DAYS_RIGHT = 22;
      const ROW_START  = 10;
      rows.forEach((emp, i) => {
        const r = ROW_START + i;
        const missing = DAYS_RIGHT - emp.marked;
        ws.getCell(`B${r}`).value = emp.abv_name;
        ws.getCell(`D${r}`).value = DAYS_RIGHT;
        ws.getCell(`E${r}`).value = emp.marked;
        ws.getCell(`F${r}`).value = missing > 0 ? `+${missing}` : String(missing);
        if (missing < 0) {
          const t = emp.transitory || "—";
          ws.getCell(`G${r}`).value = t === "sim" ? "Sim" : t === "nao" ? "Não" : "—";
        } else {
          ws.getCell(`G${r}`).value = "—";
        }
        ws.getCell(`H${r}`).value = missing === 0 ? "OK" : "Verificação";
      });
      for (let r = ROW_START + rows.length; r <= 110; r++) ws.getRow(r).hidden = true;
      ws.pageSetup = {orientation: "portrait", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                      margins: {left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0, footer: 0},};
      const pdfBuffer = await workbookToPdfBuffer(workbook, "discrepancias");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Discrepancias_Ferias_${year}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    async function handleVacationPriority(req, res) {
      const { priorityYear, employees } = req.body;
      if (!priorityYear || !Array.isArray(employees)) {
        return res.status(400).json({error: "Dados inválidos para prioridade"});
      }
      if (!CLIENT_ID || !CLIENT_SECRET) {
        return res.status(500).json({error: "Chaves Adobe não configuradas"});
      }
      const ROW_START = 10;
      const ROW_END = 43;
      const safeEmployees = employees.slice(0, ROW_END - ROW_START + 1);
      const templateResponse = await fetch(TEMPLATES.vacation_priority);
      if (!templateResponse.ok) throw new Error("Erro ao carregar template de prioridade");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const worksheet = workbook.worksheets[0];
      worksheet.getCell("C3").value = `MAPA DE PRIORIDADE DE MARCAÇÃO DE FÉRIAS - ${priorityYear}`;
      safeEmployees.forEach((emp, index) => {
        const rowNumber = ROW_START + index;
        worksheet.getCell(`B${rowNumber}`).value = emp.name || "";
        const scores = Array.isArray(emp.scores) ? emp.scores.slice(0, 24) : [];
        for (let i = 0; i < 24; i++) {
          const value = Number(scores[i]) || 0;
          const cell  = worksheet.getCell(rowNumber, 3 + i);
          cell.value  = value > 0 ? value : "-";
          if (value > 0) cell.font = { bold: true };
        }
        worksheet.getCell(rowNumber, 27).value = Number(emp.totalScore) || 0;
      });
      for (let i = ROW_START; i <= ROW_END; i++) {
        const nameCell = worksheet.getCell(`B${i}`).value;
        if (!nameCell || nameCell.toString().trim() === "") worksheet.getRow(i).hidden = true;
      }
      worksheet.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                             margins: {left: 0.25, right: 0.25, top: 0.75, bottom: 0.25, header: 0, footer: 0},};
      const pdfBuffer = await workbookToPdfBuffer(workbook, "prioridades");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Prioridades_${priorityYear}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    // ─── Salary map shared XML builder ───────────────────────────────────────────
    async function buildSalaryMapXlsx(year, month, employees) {
      const monthName = MONTH_NAMES[month - 1];
      const templateResponse = await fetch(TEMPLATES.salary_map);
      if (!templateResponse.ok) throw new Error("Erro ao carregar template do GitHub");
      const templateBuffer = await templateResponse.buffer();
      const zip = new AdmZip(templateBuffer);
      let sheetXml = zip.readAsText("xl/worksheets/sheet1.xml");
      const ROW_START = 10;
      const ROW_MAX = 220;
      const sheetDataStart = sheetXml.indexOf("<sheetData>");
      const sheetDataEnd = sheetXml.indexOf("</sheetData>") + "</sheetData>".length;
      const beforeSheetData = sheetXml.substring(0, sheetDataStart);
      const afterSheetData = sheetXml.substring(sheetDataEnd);
      const headerRows = [];
      for (const r of ["2", "3", "4", "6", "7", "8", "9"]) {
        const match = sheetXml.match(new RegExp(`<row r="${r}"[^>]*>.*?</row>`, "s"));
        if (match) headerRows.push(match[0]);
      }
      const row6Index = headerRows.findIndex((r) => r.includes(`r="6"`));
      if (row6Index !== -1) {
        const styleMatch = headerRows[row6Index].match(/<c r="B6" s="(\d+)"/);
        const originalStyle = styleMatch ? styleMatch[1] : "10";
        headerRows[row6Index] = headerRows[row6Index].replace(
          /<c r="B6"[^>]*>.*?<\/c>|<c r="B6"[^\/]*\/>/s,
          `<c r="B6" s="${originalStyle}" t="inlineStr"><is><t>MAPA SALARIAL - ${monthName} ${year}</t></is></c>`
        );
      }
      let dataRowsXml = "";
      employees.forEach((emp, index) => {
        const rowNum = ROW_START + index;
        if (rowNum > ROW_MAX) return;
        dataRowsXml += makeRowXml(rowNum, emp);
      });
      for (let i = ROW_START + employees.length; i <= ROW_MAX; i++) {
        dataRowsXml += `<row r="${i}" spans="2:9" ht="20" hidden="1" x14ac:dyDescent="0.25"><c r="B${i}" s="0"/><c r="C${i}" s="0"/><c r="D${i}" s="0"/><c r="E${i}" s="0"/><c r="F${i}" s="0"/><c r="G${i}" s="0"/><c r="H${i}" s="0"/><c r="I${i}" s="0"/><c r="J${i}" s="0"/></row>`;
      }
      return {zip, beforeSheetData, afterSheetData, headerRows, dataRowsXml, monthName};
    }
    async function handleSalaryMap(req, res) {
      const {year, month, employees}  = req.body;
      const {zip, beforeSheetData, afterSheetData, headerRows, dataRowsXml, monthName} = await buildSalaryMapXlsx(year, month, employees);
      const newSheetData = `<sheetData>${headerRows.join("")}${dataRowsXml}</sheetData>`;
      let newSheetXml = beforeSheetData + newSheetData + afterSheetData;
      newSheetXml = newSheetXml.replace(/<pageMargins[^\/]*\/>/, `<pageMargins left="0.40" right="0.25" top="0.25" bottom="0.25" header="0" footer="0"/>`);
      newSheetXml = newSheetXml.replace(/<pageSetup[^\/]*\/>/,   `<pageSetup paperSize="9" scale="75" orientation="landscape" r:id="rId1"/>`);
      newSheetXml = newSheetXml.replace(/<sheetPr><pageSetUpPr fitToPage="1"\/><\/sheetPr>/, `<sheetPr><pageSetUpPr fitToPage="0"/></sheetPr>`);
      zip.updateFile("xl/worksheets/sheet1.xml", Buffer.from(newSheetXml, "utf8"));
      const xlsxBuffer = zip.toBuffer();
      const pdfBuffer = await xlsxBufferToPdfBuffer(xlsxBuffer, `salary_${year}_${month}`);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Mapa_Salarial_${year}_${month}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    async function handleSalaryMapXlsx(req, res) {
      const {year, month, employees} = req.body;
      const {zip, beforeSheetData, afterSheetData, headerRows, dataRowsXml} = await buildSalaryMapXlsx(year, month, employees);
      const newSheetData = `<sheetData>${headerRows.join("")}${dataRowsXml}</sheetData>`;
      let newSheetXml = beforeSheetData + newSheetData + afterSheetData;
      newSheetXml = newSheetXml.replace(/<pageMargins[^\/]*\/>/, `<pageMargins left="0.25" right="0.25" top="0.25" bottom="0.25" header="0" footer="0"/>`);
      newSheetXml = newSheetXml.replace(/<pageSetup[^\/]*\/>/,   `<pageSetup paperSize="9" scale="75" orientation="landscape" r:id="rId1"/>`);
      newSheetXml = newSheetXml.replace(/<sheetPr><pageSetUpPr fitToPage="1"\/><\/sheetPr>/, `<sheetPr><pageSetUpPr fitToPage="0"/></sheetPr>`);
      zip.updateFile("xl/worksheets/sheet1.xml", Buffer.from(newSheetXml, "utf8"));
      const modifiedBuffer = zip.toBuffer();
      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      res.setHeader("Content-Disposition", `attachment; filename=Mapa_Salarial_${year}_${month}.xlsx`);
      return res.status(200).send(modifiedBuffer);
    }
    async function handleEIPAnnualMap(req, res) {
      const { year, days } = req.body;
      if (!year || !Array.isArray(days) || days.length === 0) {
        return res.status(400).json({error: "Dados incompletos: year e days obrigatórios"});
      }
      if (!CLIENT_ID || !CLIENT_SECRET) {
        return res.status(500).json({error: "Chaves Adobe não configuradas"});
      }
      const eipMap = {};
      days.forEach((r) => {eipMap[`${r.month}-${r.day}`] = r.team;});
      const allHolidays = getPortugalHolidays(year, parseMunicipalHoliday(req.body));
      const holidaySet = new Set(allHolidays.filter((h) => !h.optional).map((h) => `${h.date.getMonth() + 1}-${h.date.getDate()}`));
      const holidayOptSet = new Set(allHolidays.filter((h) =>  h.optional).map((h) => `${h.date.getMonth() + 1}-${h.date.getDate()}`));
      const templateResponse = await fetch(TEMPLATES.eip_annual_map);
      if (!templateResponse.ok) throw new Error("Erro ao carregar template EIP");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const worksheet = workbook.worksheets[0];
      worksheet.getCell("B7").value = `ENQUADRAMENTO ANUAL (EIPs) — ${year}`;
      const DAY_ROW_START = 11;
      const MAX_DAYS = 31;
      for (let mi = 0; mi < 12; mi++) {
        const month = mi + 1;
        const colBase = 2 + (mi * 3);
        const colWd = colBase + 1;
        const colTeam = colBase + 2;
        const daysInMonth = new Date(year, month, 0).getDate();
        for (let d = 1; d <= MAX_DAYS; d++) {
          const excelRow = DAY_ROW_START + (d - 1);
          const cDay = worksheet.getCell(excelRow, colBase);
          const cWd = worksheet.getCell(excelRow, colWd);
          const cTeam = worksheet.getCell(excelRow, colTeam);
          if (d > daysInMonth) {
            [cDay, cWd, cTeam].forEach((c) => {breakStyle(c); c.value = ""; setFill(c, "F8FAFC");});
            continue;
          }
          const date = new Date(year, mi, d, 12, 0, 0);
          const wd = date.getDay();
          const isWknd = wd === 0 || wd === 6;
          const isHol = holidaySet.has(`${month}-${d}`);
          const isHolOpt = holidayOptSet.has(`${month}-${d}`);
          const team = eipMap[`${month}-${d}`] || "";
          let dateBg = null;
          if (isHol) dateBg = HOLIDAY_COLOR;
          else if (isHolOpt) dateBg = HOLIDAY_OPTIONAL_COLOR;
          else if (isWknd) dateBg = WEEKEND_COLOR;
          let teamBg = "FFFFFF";
          let teamText = "334155";
          if (team === "EIP-01") {teamBg = "DBEAFE"; teamText = "1D4ED8";}
          if (team === "EIP-02") {teamBg = "DCFCE7"; teamText = "15803D";}
          breakStyle(cDay);
          cDay.value = String(d).padStart(2, "0");     
          cDay.alignment = {horizontal: "center", vertical: "middle"};
          if (dateBg) {
            setFill(cDay, dateBg);
            setFontKeepTemplate(cDay, {bold: true, italic: false, bgHex: dateBg});
          } else {
            setFontKeepTemplate(cDay, {bold: true, italic: false, bgHex: "FFFFFF"});
          }
          setBorder(cDay);
          breakStyle(cWd);
          cWd.value = WEEKDAY_NAMES[wd];
          cWd.alignment = {horizontal: "center", vertical: "middle"};
          if (dateBg) {
            setFill(cWd, dateBg);
            setFontKeepTemplate(cWd, {bold: false, italic: false, bgHex: dateBg});
          } else {
            setFontKeepTemplate(cWd, {bold: false, italic: false, bgHex: "FFFFFF"});
          }
          setBorder(cWd);
          breakStyle(cTeam);
          cTeam.value = team;
          cTeam.alignment = {horizontal: "center", vertical: "middle"};
          setFill(cTeam, teamBg);
          setFontKeepTemplate(cTeam, {bold: true, italic: false, bgHex: teamBg, forceTextColor: teamText});
          setBorder(cTeam);
        }
      }
      worksheet.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                             margins: {left: 0.20, right: 0.25, top: 0.60, bottom: 0.25, header: 0, footer: 0},};
      const pdfBuffer = await workbookToPdfBuffer(workbook, "eip_annual");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Enquadramento_EIPs_${year}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    async function handleAnnualReport(req, res, {template, lastRow = null, fileLabel = ""}) {
      const {year, format = "pdf", positiveTotal} = req.body;
        let {employees} = req.body;
        if (!year || !Array.isArray(employees) || employees.length === 0) {
          return res.status(400).json({error: "Dados incompletos: year e employees obrigatórios"});
        }
        if (format === "pdf" && (!CLIENT_ID || !CLIENT_SECRET)) {
          return res.status(500).json({error: "Chaves Adobe não configuradas"});
        }
        const ROW_START = 8;
        if (lastRow) employees = employees.slice(0, lastRow - ROW_START + 1);
        const templateResponse = await fetch(template);
        if (!templateResponse.ok) throw new Error("Erro ao carregar template do relatório anual");
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.load(await templateResponse.arrayBuffer());
        const worksheet = workbook.worksheets[0];
        worksheet.getCell("B2").value = `RELATÓRIO ANUAL DE HORAS`;
        worksheet.getCell("B4").value = `ANO: ${year}`;
        const hoursColor = (value) => {
          const v = String(value ?? "").trim();
          if (v.startsWith("-") && v.length > 1) return "FFFF0000";
          if (/^\d{1,3}:\d{2}$/.test(v) && v !== "00:00") return "FF00B050";
          return "FF000000";
        };
        const paintHours = (cell) => {
          breakStyle(cell);
          cell.font = {...(cell.font || {}), color: {argb: hoursColor(cell.value)}};
        };
        employees.forEach((emp, i) => {
          const r = ROW_START + i;
          worksheet.getCell(r, 2).value = emp.name || "";
          const cells = Array.isArray(emp.cells) ? emp.cells.slice(0, 24) : [];
          for (let k = 0; k < 24; k++) {
            const cell = worksheet.getCell(r, 3 + k);
            cell.value = cells[k] ?? "-";
            paintHours(cell);
          }
          const totalCell = worksheet.getCell(r, 27);
          totalCell.value = emp.total ?? "";
          paintHours(totalCell);
        });
      if (typeof positiveTotal === "string" && /^\d{1,4}:\d{2}$/.test(positiveTotal)) {
        const sumCell = worksheet.getCell("AA110");
        sumCell.value = positiveTotal;
        paintHours(sumCell);
      }
      if (lastRow) {
        for (let r = ROW_START + employees.length; r <= lastRow; r++) worksheet.getRow(r).hidden = true;
      }
      worksheet.pageSetup = {orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true,
                             margins: {left: 0.25, right: 0.25, top: 0.75, bottom: 0.25, header: 0, footer: 0},};
      if (format !== "pdf") {
        const buffer = await workbook.xlsx.writeBuffer();
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", `attachment; filename=Relatorio_Anual_Horas${fileLabel}_${year}.xlsx`);
        return res.status(200).send(Buffer.from(buffer));
      }
      const pdfBuffer = await workbookToPdfBuffer(workbook, "anual_horas");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename=Relatorio_Anual_Horas${fileLabel}_${year}.pdf`);
      return res.status(200).send(pdfBuffer);
    }
    async function handleAnnualIndividual(req, res) {
      return handleAnnualReport(req, res, {template: TEMPLATES.annual_individual});
    }
    async function handleAnnualGlobal(req, res) {
      return handleAnnualReport(req, res, {template: TEMPLATES.annual_global, lastRow: 108, fileLabel: "_Global"});
    }
