
export function downloadResumeFile() {
  const link = document.createElement('a');
  link.href = '/resume.pdf';
  link.download = 'Addagarla_Lehitha_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
