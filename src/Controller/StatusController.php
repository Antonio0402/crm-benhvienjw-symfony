<?php

namespace App\Controller;

use App\Service\DepartmentDirectory;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class StatusController extends AbstractController
{

    public function __construct(
        private readonly DepartmentDirectory $department,
        #[Autowire('%app.crm_name%')]
        private readonly string $crmName
    ) {}


    #[Route('/status', name: 'app_status', methods: ['GET'])]
    public function index(): Response
    {

        // return new Response(
        //     sprintf('CRM ready (%d deparments)', count($this->department->all()))
        // );
        return $this->render('status/index.html.twig', [
            'crmName' => $this->crmName,
            'departments' => $this->department->all()
        ]);
    }
    #[Route('/api/departments/{slug}', name: 'api_department_show', methods: ['GET'])]
    public function show(string $slug): JsonResponse
    {
        $dept = $this->department->find($slug);
        if($dept === null) {
            return $this->json(
                ['error' => 'Unknow department'],
                Response::HTTP_NOT_FOUND
            );
        }
        return $this->json($dept);
    }
}
