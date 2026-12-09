<?php

declare(strict_types=1);

namespace App\Service;

final class DepartmentDirectory
{
    /**
     * @return array<string, array{slug: string, label: string}>
     */
    public function all(): array
    {
        return [
            'aesthetics' => ['slug' => 'aesthetics', 'label' => 'Phẫu thuật Thẩm mỹ'],
            'dentistry'  => ['slug' => 'dentistry',  'label' => 'Nha khoa'],
            'skincare'   => ['slug' => 'skincare',   'label' => 'Điều trị Da'],
        ];
    }

    /**
     * @return array{slug: string, label: string}|null
     */
    public function find(string $slug): ?array
    {
        return $this->all()[$slug] ?? null;
    }
}