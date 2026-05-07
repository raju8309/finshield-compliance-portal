import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DisclosureService } from '../../services/disclosure';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  disclosures: any[] = [];
  
  newDisclosure = {
    employeeName: '',
    type: 'GIFT',
    description: '',
    amount: null,
    submissionDate: new Date().toISOString().split('T')[0]
  };

  constructor(private api: DisclosureService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.api.getDisclosures().subscribe(data => {
      this.disclosures = data;
    });
  }

  onSubmit() {
    this.api.submitDisclosure(this.newDisclosure).subscribe(() => {
      this.loadData(); // Refresh the table
      this.newDisclosure.description = ''; // Clear the form
      this.newDisclosure.amount = null;
    });
  }
}