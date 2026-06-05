export function buildAiBrief(candidates) {
  const top = candidates.slice(0, 3);

  return {
    systemPurpose:
      'Lua Labs usa IA para mantener un mapa vivo de literatura cientifica, cruzarlo con senales longitudinales anonimizadas y proponer hipotesis de producto investigables.',
    codexUseCases: [
      'Mantener validadores que detectan frontmatter incompleto, DOI/PMID faltantes y riesgo de exponer secretos.',
      'Refactorizar el pipeline de investigacion sin romper la estructura publica de reportes.',
      'Crear tests de regresion para que nuevos reportes sigan el esquema de evidencias.',
      'Convertir hallazgos cientificos en tareas tecnicas y contenido publico trazable.',
    ],
    openaiApiUseCases: [
      'Extraer mecanismos, cohorts, biomarcadores y limites clinicos desde papers.',
      'Generar preguntas de investigacion y contrahipotesis a partir de evidencia conflictiva.',
      'Comparar literatura semanal nueva contra senales longitudinales agregadas.',
      'Redactar briefs seguros, no diagnosticos, para producto y contenido cientifico.',
    ],
    topCandidates: top,
  };
}
