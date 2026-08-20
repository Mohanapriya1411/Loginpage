import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {


  // =====================================================
  // LOAD SAVED THEME
  // =====================================================

  loadSavedTheme(): void {

    const savedTheme =
      localStorage.getItem('app-theme');

    const savedCustomColor =
      localStorage.getItem('custom-color');


    // ===============================================
    // CUSTOM THEME
    // ===============================================

    if (
      savedTheme === 'custom' &&
      savedCustomColor
    ) {

      this.applyCustomTheme(
        savedCustomColor
      );

      return;

    }


    // ===============================================
    // PRESET THEMES
    // ===============================================

    if (
      savedTheme === 'green' ||
      savedTheme === 'purple' ||
      savedTheme === 'blue' ||
      savedTheme === 'dark'
    ) {

      this.applyTheme(savedTheme);

      return;

    }


    // ===============================================
    // DEFAULT THEME
    // ===============================================

    this.applyTheme('green');

  }


  // =====================================================
  // APPLY PRESET THEME
  // =====================================================

  applyTheme(theme: string): void {

    const root =
      document.documentElement;


    root.setAttribute(
      'data-theme',
      theme
    );


    // =================================================
    // GREEN
    // =================================================

    if (theme === 'green') {

      root.style.setProperty(
        '--primary',
        '#16a34a'
      );

      root.style.setProperty(
        '--primary-dark',
        '#15803d'
      );

      root.style.setProperty(
        '--background',
        '#f4faf6'
      );

      root.style.setProperty(
        '--surface',
        '#ffffff'
      );

      root.style.setProperty(
        '--text',
        '#1f2937'
      );

      root.style.setProperty(
        '--text-light',
        '#6b7280'
      );

      root.style.setProperty(
        '--border',
        '#dce9df'
      );

      root.style.setProperty(
        '--hover',
        '#edf8f1'
      );

      root.style.setProperty(
        '--input-bg',
        '#ffffff'
      );

    }


    // =================================================
    // PURPLE
    // =================================================

    else if (theme === 'purple') {

      root.style.setProperty(
        '--primary',
        '#7650c6'
      );

      root.style.setProperty(
        '--primary-dark',
        '#6440ad'
      );

      root.style.setProperty(
        '--background',
        '#f8f7fb'
      );

      root.style.setProperty(
        '--surface',
        '#ffffff'
      );

      root.style.setProperty(
        '--text',
        '#27202f'
      );

      root.style.setProperty(
        '--text-light',
        '#8b8297'
      );

      root.style.setProperty(
        '--border',
        '#e8e4ed'
      );

      root.style.setProperty(
        '--hover',
        '#f3effc'
      );

      root.style.setProperty(
        '--input-bg',
        '#ffffff'
      );

    }


    // =================================================
    // BLUE
    // =================================================

    else if (theme === 'blue') {

      root.style.setProperty(
        '--primary',
        '#2563eb'
      );

      root.style.setProperty(
        '--primary-dark',
        '#1d4ed8'
      );

      root.style.setProperty(
        '--background',
        '#f5f8ff'
      );

      root.style.setProperty(
        '--surface',
        '#ffffff'
      );

      root.style.setProperty(
        '--text',
        '#1f2937'
      );

      root.style.setProperty(
        '--text-light',
        '#6b7280'
      );

      root.style.setProperty(
        '--border',
        '#dbe5f5'
      );

      root.style.setProperty(
        '--hover',
        '#edf4ff'
      );

      root.style.setProperty(
        '--input-bg',
        '#ffffff'
      );

    }


    // =================================================
    // DARK
    // =================================================

    else if (theme === 'dark') {

      root.style.setProperty(
        '--primary',
        '#9b7bea'
      );

      root.style.setProperty(
        '--primary-dark',
        '#825fd0'
      );

      root.style.setProperty(
        '--background',
        '#17141d'
      );

      root.style.setProperty(
        '--surface',
        '#211d28'
      );

      root.style.setProperty(
        '--text',
        '#f5f2f8'
      );

      root.style.setProperty(
        '--text-light',
        '#aaa2b3'
      );

      root.style.setProperty(
        '--border',
        '#393341'
      );

      root.style.setProperty(
        '--hover',
        '#2b2535'
      );

      root.style.setProperty(
        '--input-bg',
        '#292332'
      );

    }

  }


  // =====================================================
  // APPLY CUSTOM COLOR
  // =====================================================

  applyCustomTheme(color: string): void {

    const root =
      document.documentElement;


    root.setAttribute(
      'data-theme',
      'custom'
    );


    // Main color

    root.style.setProperty(
      '--primary',
      color
    );


    // Darker button color
    // Fallback to selected color when no
    // darker value is calculated.

    root.style.setProperty(
      '--primary-dark',
      this.adjustColor(
        color,
        -20
      )
    );


    // Background

    root.style.setProperty(
      '--background',
      '#f8fafc'
    );


    // Surface

    root.style.setProperty(
      '--surface',
      '#ffffff'
    );


    // Text

    root.style.setProperty(
      '--text',
      '#1f2937'
    );


    // Light text

    root.style.setProperty(
      '--text-light',
      '#6b7280'
    );


    // Border

    root.style.setProperty(
      '--border',
      this.adjustColor(
        color,
        70
      )
    );


    // Hover

    root.style.setProperty(
      '--hover',
      this.adjustColor(
        color,
        90
      )
    );


    // Input

    root.style.setProperty(
      '--input-bg',
      '#ffffff'
    );

  }


  // =====================================================
  // ADJUST COLOR
  // =====================================================

  private adjustColor(
    color: string,
    amount: number
  ): string {

    let hex =
      color.replace(
        '#',
        ''
      );


    if (hex.length === 3) {

      hex = hex
        .split('')
        .map(
          char => char + char
        )
        .join('');

    }


    const num =
      parseInt(
        hex,
        16
      );


    let r =
      (num >> 16) + amount;

    let g =
      ((num >> 8) & 0x00FF) + amount;

    let b =
      (num & 0x0000FF) + amount;


    r = Math.max(
      0,
      Math.min(
        255,
        r
      )
    );


    g = Math.max(
      0,
      Math.min(
        255,
        g
      )
    );


    b = Math.max(
      0,
      Math.min(
        255,
        b
      )
    );


    return (
      '#' +
      (
        (1 << 24) +
        (r << 16) +
        (g << 8) +
        b
      )
        .toString(16)
        .slice(1)
    );

  }

}