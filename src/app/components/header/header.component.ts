import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      { label: 'Trang chủ', icon: 'pi pi-fw pi-home', url: '#' },
      { label: 'Giới thiệu', icon: 'pi pi-fw pi-info-circle', url: '#about' },
      { label: 'Cho thuê iPhone', icon: 'pi pi-fw pi-mobile', url: '#chothue' },
      { label: 'Giải pháp CNTT', icon: 'pi pi-fw pi-desktop', url: '#solution' },
      { label: 'Liên hệ', icon: 'pi pi-fw pi-envelope', url: '#footer' }
    ];
  }
}
