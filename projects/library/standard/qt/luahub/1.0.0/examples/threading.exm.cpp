/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   EXAMPLE: Worker lifecycle

   Illustrates cooperative interruption and joining for bounded work.

   PUBLIC
   int main(int argc, char **argv): Runs the example.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
#include <QCoreApplication>
#include <QThread>
#include <QObject>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Runs a bounded worker and joins before destroying its thread owner.
 * @param argc Number of process arguments supplied to Qt.
 * @param argv Process argument storage retained for the application lifetime.
 * @return The application event-loop exit status.
 */
int main(int argc, char **argv)
{

   QCoreApplication app(argc, argv);
   QThread *thread = QThread::create([]()
   {

      for (int step = 0; step < 100; ++step)
      {

         if (QThread::currentThread()->isInterruptionRequested())
         {
            return;
         }

         // Perform one bounded unit of work here.

      }

   });

   QObject::connect(thread, &QThread::finished, &app, &QCoreApplication::quit,
                    Qt::QueuedConnection);
   thread->start();

   const int result = app.exec();

   thread->requestInterruption();
   thread->wait();
   delete thread;

   return result;

}
