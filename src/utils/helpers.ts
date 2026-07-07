export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export interface MockUploadedFile {
  url: string;
  name: string;
  size: string;
}

export function mockFileUpload(file: File): Promise<MockUploadedFile> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      resolve({
        url: `#uploaded-resume-${Date.now()}`,
        name: file.name,
        size: `${sizeMB} MB`,
      });
    }, 1000); // 1 second artificial upload delay
  });
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'applied':
      return 'bg-blue-50 text-blue-700 border-blue-100';
    case 'reviewing':
      return 'bg-yellow-50 text-yellow-700 border-yellow-100';
    case 'accepted':
      return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    case 'rejected':
      return 'bg-rose-50 text-rose-700 border-rose-100';
    case 'interview_scheduled':
      return 'bg-purple-50 text-purple-700 border-purple-100';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-100';
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'applied': return 'Applied';
    case 'reviewing': return 'In Review';
    case 'accepted': return 'Offer Extended';
    case 'rejected': return 'Closed';
    case 'interview_scheduled': return 'Interview Scheduled';
    default: return status;
  }
}
