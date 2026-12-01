import { DishModal } from '@/screens/store-dish';
import { HomeScreen } from '@/screens/store-home';

export default async function DishPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <>
      <div className='container mx-auto'>
        <HomeScreen />
      </div>
      <DishModal dishId={id} closeBehavior='push' />
    </>
  );
}
