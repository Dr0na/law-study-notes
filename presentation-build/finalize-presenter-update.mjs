import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pathToFileURL } from 'node:url';

const workspaceDir=fileURLToPath(new URL('..', import.meta.url));
const skillDir=process.env.PRESENTATIONS_SKILL_DIR;
if (!skillDir) throw new Error('Set PRESENTATIONS_SKILL_DIR to the local presentations skill directory.');
const {finalizePresentation}=await import(pathToFileURL(path.join(skillDir,'container_tools/artifact_tool_utils.mjs')).href);
for (const [stem,candidate,finalName] of [
  ['standard','A_S_Mohammed_Rafi_Case_Presentation_Student.pptx','A_S_Mohammed_Rafi_Case_Presentation_Student_Final.pptx'],
  ['print','A_S_Mohammed_Rafi_Case_Presentation_Print_Friendly_Student.pptx','A_S_Mohammed_Rafi_Case_Presentation_Print_Friendly_Student_Final.pptx'],
]) {
  const result=await finalizePresentation({
    explicitTotalSlideCount:7,
    workspaceDir,
    candidatePath:path.join(workspaceDir,'presentation-build',candidate),
    finalPath:path.join(workspaceDir,'presentation-build',finalName),
    pythonExecutable:process.env.PRESENTATIONS_PYTHON || 'python3',
    integrityValidatorPath:path.join(skillDir,'container_tools/inspect_presentation_package_integrity.py'),
    layoutValidatorPath:path.join(skillDir,'container_tools/inspect_presentation_layout_geometry.py'),
    layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-heading-fit'],
    requiredNativeTableOwnerSlides:[],
    requiredNativeChartOwnerSlides:[],
    fontPolicy:{basis:'design',families:['Aptos']},
    verifyArtifactToolImport:true,
    receiptPath:path.join(workspaceDir,`presenter-update-${stem}-validation.json`),
  });
  console.log(JSON.stringify({stem,finalPath:result.finalPath,slideCount:result.packageIntegrity?.slide_count}));
}
