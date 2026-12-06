import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface JobOpening {
  department: string;
  title: string;
  description: string;
  skills: string[];
}

@Component({
  imports: [RouterLink],
  selector: 'app-jobs-opening',
  styleUrl: './jobs-opening.scss',
  templateUrl: './jobs-opening.html',
})
export class JobsOpening implements OnInit {
  private activatedRoute = inject(ActivatedRoute);

  protected job?: JobOpening;

  private readonly jobParams: Partial<Record<string, JobOpening>> = {
    frontend_dev: {
      department: 'Engineering',
      title: 'Frontend Developer',
      description:
        'Create accessible, responsive interfaces with care for both the details and the whole experience.',
      skills: ['Angular', 'HTML', 'CSS', 'JavaScript'],
    },
    backend_dev: {
      department: 'Engineering',
      title: 'Backend Developer',
      description:
        'Build dependable services and APIs that make ambitious products work beautifully behind the scenes.',
      skills: ['Node.js', 'NestJS', 'PostgreSQL'],
    },
    uxui: {
      department: 'Product',
      title: 'UI/UX Designer',
      description:
        'Turn user needs into clear journeys, thoughtful interfaces, and prototypes ready to learn from.',
      skills: ['Figma', 'UI design', 'Prototyping'],
    },
  };

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const jobId = params.get('id');
      this.job = jobId ? this.jobParams[jobId] : undefined;
    });
  }
}
